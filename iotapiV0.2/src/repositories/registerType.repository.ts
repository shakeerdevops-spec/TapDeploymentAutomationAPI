import { CreateRegisterTypeDto, GetRegisterTypesDto } from '@src/validators';

import { IRegisterTypeDocument } from '@src/models/registerType.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';
import { RegisterType } from '@src/models';

class RegisterTypeRepository {
  async create(data: CreateRegisterTypeDto): Promise<IRegisterTypeDocument> {
    Logger.info('RegisterType - repository - create');
    return RegisterType.create(data);
  }

  async find(query: GetRegisterTypesDto): Promise<IRegisterTypeDocument[]> {
    Logger.info('RegisterType - repository - find');
    return RegisterType.find(query).exec();
  }

  async findById(id: string): Promise<IRegisterTypeDocument | null> {
    Logger.info('RegisterType - repository - findById');
    return RegisterType.findById(id).exec();
  }

  async updateOne(id: string, data: any): Promise<any | null> {
    Logger.info('RegisterType - repositories - updateOne');
    return RegisterType.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<IRegisterTypeDocument | null> {
    Logger.info('RegisterType - repository - delete');
    return RegisterType.findByIdAndUpdate(id).exec();
  }

  async aggregate(pipeline: PipelineStage[]): Promise<IRegisterTypeDocument[]> {
    Logger.info('RegisterType - repository - aggregate');
    return RegisterType.aggregate(pipeline).exec();
  }
}

export default RegisterTypeRepository;
