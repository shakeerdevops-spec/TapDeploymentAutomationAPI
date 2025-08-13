import { CreateUserGroupsSchemaDto, GetUserGroupsSchemaDto, UpdateUserGroupsSchemaDto } from '@src/validators';

import { IUserGroupsDocument } from '@src/models/userGroups.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';
import { UserGroupsModel } from '@src/models';

class UserGroupsRepository {
  async create(data: CreateUserGroupsSchemaDto): Promise<IUserGroupsDocument> {
    Logger.info('UserGroup - repositories - create');
    return UserGroupsModel.create(data);
  }

  async find(query: GetUserGroupsSchemaDto) {
    Logger.info('UserGroup - repositories - find');
    return UserGroupsModel.find(query).exec();
  }
  async findById(groupId: string): Promise<IUserGroupsDocument | null> {
    Logger.info('UserGroup - repositories - findById');
    return UserGroupsModel.findById(groupId).exec();
  }

  async findByIdAndUpdate(id: string, data: UpdateUserGroupsSchemaDto): Promise<IUserGroupsDocument | null> {
    Logger.info('UserGroup - repositories - findByIdAndUpdate');
    return UserGroupsModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async updateOne(id: string, data: any): Promise<any | null> {
    Logger.info('UserGroup - repositories - findByIdAndUpdate');
    return UserGroupsModel.updateOne({ _id: id }, [data]).exec();
  }

  async delete(id: string): Promise<IUserGroupsDocument | null> {
    Logger.info('UserGroup - repositories - delete');
    return UserGroupsModel.findByIdAndUpdate(id).exec();
  }
  async bulkWrite(operations: any[]): Promise<any> {
    Logger.info('UserGroup - repositories - bulkWrite');
    return UserGroupsModel.bulkWrite(operations);
  }

  async aggregate(pipeline: PipelineStage[]): Promise<IUserGroupsDocument[]> {
    return UserGroupsModel.aggregate(pipeline).exec();
  }
}

export default UserGroupsRepository;
