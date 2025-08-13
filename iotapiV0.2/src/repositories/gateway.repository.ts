import { CreateGatewayDto, GetGatewaysDto, UpdateGatewayDto } from '@src/validators';

import { Gateway } from '@src/models';
import { IGatewayDocument } from '@src/models/gateway.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';

class GatewayRepository {
  public async create(data: CreateGatewayDto): Promise<IGatewayDocument> {
    Logger.info('Gateway - repository - createGateway');
    return Gateway.create(data);
  }

  public async find(query: GetGatewaysDto): Promise<IGatewayDocument[]> {
    Logger.info('Gateway - repository - find');
    return Gateway.find(query).exec();
  }

  public async findById(id: string): Promise<IGatewayDocument | null> {
    Logger.info('Gateway - repository - findById');
    return Gateway.findById(id).exec();
  }

  public async update(id: string, data: UpdateGatewayDto): Promise<IGatewayDocument | null> {
    Logger.info('Gateway - repository - updateGateway');
    return Gateway.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async updateOne(filter: object, data: any): Promise<any | null> {
    Logger.info('Gateway - repositories - updateOne');
    return Gateway.updateOne(filter, [data]).exec();
  }

  public async delete(id: string): Promise<IGatewayDocument | null> {
    Logger.info('Gateway - repository - delete');
    return Gateway.findByIdAndDelete(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IGatewayDocument[]> {
    Logger.info('Gateway - repository - aggregate');
    return Gateway.aggregate(pipeline).exec();
  }
}

export default GatewayRepository;
