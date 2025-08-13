import { CreateUserGroupsSchemaDto, GetUserGroupsSchemaDto, UpdateUserGroupsSchemaDto } from '@src/validators';
import { UserGroupsRepository, UserRepository } from '@src/repositories';
import { generateBulkOperations, getListOfIdsUpdateQuery } from '@src/queries/common.queries';
import { getGroupWithUserDetailsAggregation, getGroupsWithMemberCountAggregation } from '@src/aggregations';

import { IUserDocument } from '@src/models/user.model';
import { IUserGroups } from '@src/interfaces';
import Logger from '@src/common/logger/logger';
import { Request } from 'express';
import { STATUSES } from '@src/constants';

class UserGroupsService {
  private userGroupsRepository: UserGroupsRepository;
  private userRepository: UserRepository;

  constructor(
    userGroupsRepository: UserGroupsRepository = new UserGroupsRepository(),
    userRepository: UserRepository = new UserRepository(),
  ) {
    this.userGroupsRepository = userGroupsRepository;
    this.userRepository = userRepository;
  }

  public async createGroup(groupData: CreateUserGroupsSchemaDto): Promise<IUserGroups> {
    Logger.info('UserGroup - services - createGroup');
    return this.userGroupsRepository.create(groupData);
  }

  public async getGroupsWithMembers(req: Request): Promise<IUserGroups[]> {
    Logger.info('UserGroup - services - getGroupsWithMembers');
    const { clientId } = req.user as unknown as IUserDocument;
    const filter = req.query as GetUserGroupsSchemaDto;
    const reqQuery: Record<string, any> = {
      clientId,
      status: STATUSES.ACTIVE,
    };
    if (filter?.search) {
      const searchVal = filter.search.trim();
      if (searchVal) {
        reqQuery.$or = [{ name: { $regex: searchVal, $options: 'i' } }];
      }
    }
    const pipeline = getGroupsWithMemberCountAggregation(reqQuery);
    return this.userGroupsRepository.aggregate(pipeline);
  }

  public async getGroupById(id: string): Promise<IUserGroups | null> {
    Logger.info('UserGroup - services - getGroupById');
    const aggregationPipeline = getGroupWithUserDetailsAggregation(id);
    const result = await this.userGroupsRepository.aggregate(aggregationPipeline);
    return result.length > 0 ? result[0] : null;
  }

  public async updateGroup(id: string, data: UpdateUserGroupsSchemaDto) {
    Logger.info('UserGroup - services - updateGroup');
    const { users, ...rest } = data;
    const { newUsers = [], removeUsers = [] } = users || {};
    const operations = generateBulkOperations(id, newUsers, removeUsers, 'groups', '_id');
    if (operations.length > 0) {
      await this.userRepository.bulkWrite(operations);
    }
    const updateQuery = {
      $set: {
        ...getListOfIdsUpdateQuery({
          field: 'users',
          new: newUsers,
          removed: removeUsers,
        }),
        ...rest,
      },
    };
    await this.userGroupsRepository.updateOne(id, updateQuery);
    return this.getGroupById(id);
  }

  public async deleteGroup(id: string): Promise<IUserGroups | null> {
    Logger.info('UserGroup - services - deleteGroup');
    const group = await this.userGroupsRepository.findByIdAndUpdate(id, { status: STATUSES.INACTIVE });

    if (group) {
      const userUpdateOperations: any[] = [];
      if (group.users && group.users.length > 0) {
        group.users.forEach((userId) => {
          userUpdateOperations.push({
            updateOne: {
              filter: { _id: userId },
              update: { $pull: { groups: id } },
            },
          });
        });
        await this.userRepository.bulkWrite(userUpdateOperations);
      }
    }
    return group;
  }
}

export default UserGroupsService;
