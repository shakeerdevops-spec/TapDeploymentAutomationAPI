import { CreateTagDataTypesDto, GetTagDataTypesDto, UpdateTagDataTypesDto } from '@src/validators';

import { ITagDataTypesDocument } from '@src/models/tagDataTypes.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';
import { TagDataTypesModel } from '@src/models';

class TagDataTypesRepository {
  async create(data: CreateTagDataTypesDto): Promise<ITagDataTypesDocument> {
    Logger.info('TagDataTypes - repository - create');
    return TagDataTypesModel.create(data);
  }

  async find(query: GetTagDataTypesDto): Promise<ITagDataTypesDocument[]> {
    Logger.info('TagDataTypes - repository - find');
    return TagDataTypesModel.find(query).exec();
  }

  async findById(id: string): Promise<ITagDataTypesDocument | null> {
    Logger.info('TagDataTypes - repository - findById');
    return TagDataTypesModel.findById(id).exec();
  }

  async findByIdAndUpdate(id: string, data: UpdateTagDataTypesDto): Promise<ITagDataTypesDocument | null> {
    Logger.info('TagDataTypes - repository - findByIdAndUpdate');
    return TagDataTypesModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<ITagDataTypesDocument | null> {
    Logger.info('TagDataTypes - repository - delete');
    return TagDataTypesModel.findByIdAndUpdate(id).exec();
  }

  async aggregate(pipeline: PipelineStage[]): Promise<ITagDataTypesDocument[]> {
    return TagDataTypesModel.aggregate(pipeline).exec();
  }
}

export default TagDataTypesRepository;
