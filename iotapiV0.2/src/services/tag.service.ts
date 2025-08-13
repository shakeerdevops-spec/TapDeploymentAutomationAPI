import { CRUD_OPERATIONS, STATUSES, TOPICS } from '@src/constants';
import {
  ConnectionManagementRepository,
  DeviceRepository,
  GatewayRepository,
  RegisterTypeRepository,
  TagDataTypesRepository,
  TagGroupsRepository,
  TagRepository,
} from '@src/repositories';
import { CreateTagDto, GetTagsDto, GetUnassignedTagsSchema, UpdateTagDto } from '@src/validators';
import { ITag, IUser } from '@src/interfaces';
import { generateBulkOperations, getListOfIdsUpdateQuery } from '@src/queries/common.queries';
import { getTagsAggregation, getUnassignedTagsAggregation } from '@src/aggregations/tags';

import { IUserDocument } from '@src/models/user.model';
import Logger from '@src/common/logger/logger';
import { ObjectId } from '@src/models';
import { Request } from 'express';
import { publishMasterDataToGateway } from '@src/utils/mqtt.utils';

class TagService {
  private tagRepository: TagRepository;
  private gatewayRepository: GatewayRepository;
  private connectionManagementRepository: ConnectionManagementRepository;
  private tagDataTypesRepository: TagDataTypesRepository;
  private tagGroupsRepository: TagGroupsRepository;
  private deviceRepository: DeviceRepository;
  private registerTypeRepository: RegisterTypeRepository;

  constructor(
    tagRepository: TagRepository = new TagRepository(),
    gatewayRepository: GatewayRepository = new GatewayRepository(),
    tagDataTypesRepository: TagDataTypesRepository = new TagDataTypesRepository(),
    tagGroupsRepository: TagGroupsRepository = new TagGroupsRepository(),
    connectionManagementRepository: ConnectionManagementRepository = new ConnectionManagementRepository(),
    deviceRepository: DeviceRepository = new DeviceRepository(),
    registerTypeRepository: RegisterTypeRepository = new RegisterTypeRepository(),
  ) {
    this.tagRepository = tagRepository;
    this.gatewayRepository = gatewayRepository;
    this.tagDataTypesRepository = tagDataTypesRepository;
    this.tagGroupsRepository = tagGroupsRepository;
    this.connectionManagementRepository = connectionManagementRepository;
    this.deviceRepository = deviceRepository;
    this.registerTypeRepository = registerTypeRepository;
  }

  public async createTag(req: Request): Promise<ITag> {
    Logger.info('Tags - service - createTag');
    const tagData: CreateTagDto = req.body;
    const user: IUser = req.user as unknown as IUser;
    const resp = await this.tagRepository.create(tagData);
    if (tagData.groups && tagData.groups.length > 0) {
      const bulkOperations = tagData.groups.map((groupId) => ({
        updateOne: {
          filter: { _id: groupId },
          update: { $addToSet: { tags: resp._id } },
        },
      }));
      await this.tagGroupsRepository.bulkWrite(bulkOperations);
    }
    // publishing connection details to gateway
    const deviceId = resp.deviceId as unknown as string;
    this.publishTagDetailsToGateway({
      deviceId,
      user,
      operation: CRUD_OPERATIONS.CREATE,
      reqData: { ...tagData, _id: resp.id },
    });
    return resp;
  }

  public async getTag(req: Request): Promise<ITag[]> {
    Logger.info('Tags - service - getTag');
    const { clientId } = req.user as unknown as IUserDocument;
    const reqQuery = req.query as unknown as GetTagsDto;
    if (clientId) {
      reqQuery.clientId = clientId as unknown as string;
    }
    reqQuery.status = reqQuery.status || STATUSES.ACTIVE;
    const pipeline = getTagsAggregation(reqQuery);
    console.log('🚀 ~ TagService ~ getTag ~ pipeline:', JSON.stringify(pipeline, null, 2));
    const result = await this.tagRepository.aggregate(pipeline);
    return result;
  }

  public async getUnassignedTags(req: Request): Promise<ITag[] | null> {
    Logger.info('User - services - getUnassignedTags');
    const { clientId } = req.user as unknown as IUserDocument;
    const reqQuery = req.query as unknown as GetUnassignedTagsSchema;

    if (clientId) {
      reqQuery.clientId = clientId as unknown as string;
    }

    reqQuery.status = reqQuery.status || STATUSES.ACTIVE;

    const aggregation = getUnassignedTagsAggregation(reqQuery);
    const resp = await this.tagRepository.aggregate(aggregation);
    return resp;
  }

  public async getTagById(id: string): Promise<ITag | null> {
    Logger.info('Tags - service - getTagById');
    return this.tagRepository.findById(id);
  }
  public async updateTag(req: Request): Promise<ITag | null> {
    Logger.info('Tags - service - updateTag');
    const tagId = req.params.id;
    const updateData: UpdateTagDto = req.body;
    const user: IUser = req.user as unknown as IUser;
    const { groups, deviceId, machineId, dataTypeId, registerTypeId, ...rest } = updateData;
    const { addGroups = [], removeGroups = [] } = groups || {};
    if (addGroups.length > 0 || removeGroups.length > 0) {
      const Operations = generateBulkOperations(tagId, addGroups, removeGroups, 'tags', '_id');
      if (Operations.length > 0) {
        await this.tagGroupsRepository.bulkWrite(Operations);
      }
    }
    const updateQuery = {
      $set: {
        ...getListOfIdsUpdateQuery({
          field: 'groups',
          new: addGroups,
          removed: removeGroups,
        }),
        deviceId: new ObjectId(deviceId),
        machineId: new ObjectId(machineId),
        dataTypeId: new ObjectId(dataTypeId),
        registerTypeId: new ObjectId(registerTypeId),
        ...rest,
      },
    };
    const resp = await this.tagRepository.updateOne(tagId, updateQuery);
    if (resp && resp.matchedCount > 0) {
      const updatedTag = await this.getTagById(tagId);
      const deviceId = updatedTag?.deviceId as unknown as string;
      this.publishTagDetailsToGateway({
        deviceId,
        user,
        operation: CRUD_OPERATIONS.UPDATE,
        reqData: updateData,
        tagId,
      });
      return updatedTag;
    }

    return null;
  }
  public async deleteTag(req: Request): Promise<ITag | null> {
    Logger.info('Tags - service - deleteTag');

    const tagId = req.params.id;
    const user: IUser = req.user as unknown as IUser;
    const tag = await this.tagRepository.findByIdAndUpdate(tagId, { status: STATUSES.INACTIVE });

    if (tag) {
      const groupUpdateOperations: any[] = [];
      if (tag.groups && tag.groups.length > 0) {
        tag.groups.forEach((groupId) => {
          groupUpdateOperations.push({
            updateOne: {
              filter: { _id: groupId },
              update: { $pull: { tags: tagId } },
            },
          });
        });
        await this.tagGroupsRepository.bulkWrite(groupUpdateOperations);
      }
      if (tag) {
        const deviceId = tag.deviceId as unknown as string;
        this.publishTagDetailsToGateway({
          deviceId,
          user,
          operation: CRUD_OPERATIONS.DELETE,
          tagId,
        });
        return tag;
      }
    }
    return null;
  }

  public async publishTagDetailsToGateway(data: {
    deviceId: string;
    user: IUser;
    operation: string;
    reqData?: any;
    tagId?: string;
  }) {
    Logger.info('Tags - service - publishTagDetailsToGateway');
    const { deviceId, user, operation, reqData, tagId } = data;

    this.connectionManagementRepository
      .find({ deviceId })
      .then((connectionDetails) => {
        if (connectionDetails && connectionDetails.length > 0) {
          const gatewayId = connectionDetails[0].gatewayId as unknown as string;

          this.gatewayRepository.findById(gatewayId).then(async (gatewayDetails) => {
            if (gatewayDetails) {
              const clientId = user.clientId as unknown as string;
              if (operation !== CRUD_OPERATIONS.DELETE) {
                const dataTypeDetails = await this.tagDataTypesRepository.findById(reqData.dataTypeId);
                if (dataTypeDetails) {
                  reqData.bitSize = dataTypeDetails.bitSize;
                  reqData.dataType = dataTypeDetails.name;
                }
                const deviceDetails = await this.deviceRepository.findById(reqData.deviceId);
                if (deviceDetails) {
                  reqData.deviceName = deviceDetails.name;
                }
                const registerTypeDetails = await this.registerTypeRepository.findById(reqData.registerTypeId);
                if (registerTypeDetails) {
                  reqData.registerType = registerTypeDetails.name;
                  reqData.writeCode = registerTypeDetails.writeCode;
                  reqData.readCode = registerTypeDetails.readCode;
                }
              }
              publishMasterDataToGateway({
                clientId,
                topic: TOPICS.TAG_MANAGEMENT,
                operation,
                reqData,
                gatewayKey: gatewayDetails.gatewayKey,
                id: tagId as string,
              });
            }
          });
        }
      })
      .catch((error) => {
        Logger.error(`DeviceService ~ createDevice ~ error:${error}`);
      });
  }
}

export default TagService;
