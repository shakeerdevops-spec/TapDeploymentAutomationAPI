import { CreateModuleDto, GetModulesDto, UpdateModuleDto } from '@src/validators';

import { IModuleDocument } from '@src/models/module.model';
import Logger from '@src/common/logger/logger';
import { Module } from '@src/models';
import { PipelineStage } from 'mongoose';

class ModuleRepository {
  public async create(data: CreateModuleDto): Promise<IModuleDocument> {
    Logger.info('Module - repository - create');
    return Module.create(data);
  }

  public async find(query: GetModulesDto): Promise<IModuleDocument[]> {
    Logger.info('Module - repository - find');
    return Module.find(query).exec();
  }

  public async findById(id: string): Promise<IModuleDocument | null> {
    Logger.info('Module - repository - findById');
    return Module.findById(id).exec();
  }

  public async update(id: string, data: UpdateModuleDto): Promise<IModuleDocument | null> {
    Logger.info('Module - repository - update');
    return Module.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  public async updateOne(id: string, data: any): Promise<any | null> {
    Logger.info('Module - repositories - updateOne');
    return Module.updateOne({ _id: id }, [data]).exec();
  }

  public async delete(id: string): Promise<IModuleDocument | null> {
    Logger.info('Module - repository - delete');
    return Module.findByIdAndDelete(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IModuleDocument[]> {
    Logger.info('Module - repository - aggregate');
    return Module.aggregate(pipeline).exec();
  }
}
export default ModuleRepository;
