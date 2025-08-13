import {
  CreateConnectionManagementDto,
  GetConnectionManagementsDto,
  UpdateConnectionManagementDto,
} from '@src/validators';

import { ConnectionManagementModel } from '@src/models';
import { IConnectionManagementDocument } from '@src/models/connectionManagement.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';

class ConnectionManagementRepository {
  async create(data: CreateConnectionManagementDto): Promise<IConnectionManagementDocument> {
    Logger.info('ConnectionManagement - repository - create');
    return ConnectionManagementModel.create(data);
  }

  async find(query: GetConnectionManagementsDto): Promise<IConnectionManagementDocument[]> {
    Logger.info('ConnectionManagement - repository - find');
    return ConnectionManagementModel.find(query).exec();
  }

  async findById(id: string): Promise<IConnectionManagementDocument | null> {
    Logger.info('ConnectionManagement - repository - findById');
    return ConnectionManagementModel.findById(id).exec();
  }

  async update(id: string, data: UpdateConnectionManagementDto): Promise<IConnectionManagementDocument | null> {
    Logger.info('ConnectionManagement - repository - update');
    return ConnectionManagementModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async updateOne(filter: object, data: any): Promise<any | null> {
    Logger.info('ConnectionManagement - repositories - updateOne');
    return ConnectionManagementModel.updateOne(filter, [data]).exec();
  }

  async updateMany(filter: object, data: any): Promise<any | null> {
    Logger.info('ConnectionManagement - repositories - updateOne');
    return ConnectionManagementModel.updateMany(filter, { $set: data }).exec();
  }

  async delete(id: string): Promise<IConnectionManagementDocument | null> {
    Logger.info('ConnectionManagement - repository - delete');
    return ConnectionManagementModel.findByIdAndUpdate(id).exec();
  }

  async aggregate(pipeline: PipelineStage[]): Promise<IConnectionManagementDocument[]> {
    Logger.info('ConnectionManagement - repository - aggregate');
    return ConnectionManagementModel.aggregate(pipeline).exec();
  }
}

export default ConnectionManagementRepository;
