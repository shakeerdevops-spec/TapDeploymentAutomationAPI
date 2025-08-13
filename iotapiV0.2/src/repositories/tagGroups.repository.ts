import { CreateTagGroupsSchemaDto, GetTagGroupsSchemaDto, UpdateTagGroupsSchemaDto } from '@src/validators';

import { ITagGroupsDocument } from '@src/models/tagGroups.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';
import { TagGroupsModel } from '@src/models';

class TagGroupsRepository {
  async create(data: CreateTagGroupsSchemaDto): Promise<ITagGroupsDocument> {
    Logger.info('TagGroup - repositories - create');
    return TagGroupsModel.create(data);
  }

  async find(query: GetTagGroupsSchemaDto) {
    Logger.info('TagGroup - repositories - find');
    return TagGroupsModel.find(query).exec();
  }
  async findById(groupId: string): Promise<ITagGroupsDocument | null> {
    Logger.info('TagGroup - repositories - findById');
    return TagGroupsModel.findById(groupId).exec();
  }

  async findByIdAndUpdate(id: string, data: UpdateTagGroupsSchemaDto): Promise<ITagGroupsDocument | null> {
    Logger.info('TagGroup - repositories - findByIdAndUpdate');
    return TagGroupsModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async updateOne(id: string, data: any): Promise<any | null> {
    Logger.info('TagGroup - repositories - findByIdAndUpdate');
    return TagGroupsModel.updateOne({ _id: id }, [data]).exec();
  }

  async delete(id: string): Promise<ITagGroupsDocument | null> {
    Logger.info('TagGroup - repositories - delete');
    return TagGroupsModel.findByIdAndUpdate(id).exec();
  }
  async bulkWrite(operations: any[]): Promise<any> {
    Logger.info('TagGroup - repositories - bulkWrite');
    return TagGroupsModel.bulkWrite(operations);
  }

  async aggregate(pipeline: PipelineStage[]): Promise<ITagGroupsDocument[]> {
    return TagGroupsModel.aggregate(pipeline).exec();
  }
}

export default TagGroupsRepository;
