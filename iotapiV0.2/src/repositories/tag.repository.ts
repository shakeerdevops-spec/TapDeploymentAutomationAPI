import { CreateTagDto, GetTagsDto, UpdateTagDto } from '@src/validators';

import { ITagDocument } from '@src/models/tag.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';
import { Tag } from '@src/models';

class TagRepository {
  async create(data: CreateTagDto): Promise<ITagDocument> {
    Logger.info('Tags - repository - create');
    return Tag.create(data);
  }

  async find(query: GetTagsDto): Promise<ITagDocument[]> {
    Logger.info('Tags - repository - find');
    return Tag.find(query).exec();
  }

  async findById(id: string): Promise<ITagDocument | null> {
    Logger.info('Tags - repository - findById');
    return Tag.findById(id).exec();
  }

  async findByIdAndUpdate(id: string, data: UpdateTagDto): Promise<ITagDocument | null> {
    Logger.info('Tags - repository - update');
    return Tag.findByIdAndUpdate(id, data, { new: true }).exec();
  }
  async updateOne(id: string, data: any): Promise<any | null> {
    Logger.info('Tag - repositories - updateOne');
    return Tag.updateOne({ _id: id }, [data]).exec();
  }
  public async bulkWrite(operations: any[]): Promise<any> {
    Logger.info('Tag - repositories - bulkWrite');
    return Tag.bulkWrite(operations);
  }

  async delete(id: string): Promise<ITagDocument | null> {
    Logger.info('Tags - repository - delete');
    return Tag.findByIdAndUpdate(id).exec();
  }

  async aggregate(pipeline: PipelineStage[]): Promise<ITagDocument[]> {
    Logger.info('Tags - repository - aggregate');
    return Tag.aggregate(pipeline).exec();
  }
}

export default TagRepository;
