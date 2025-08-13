import {
  CreateCommunicationProtocolDto,
  GetCommunicationProtocolsDto,
  UpdateCommunicationProtocolDto,
} from '@src/validators';

import { CommunicationProtocolModel } from '@src/models';
import { ICommunicationProtocolDocument } from '@src/models/communicationProtocol.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';

class CommunicationProtocolRepository {
  async create(data: CreateCommunicationProtocolDto): Promise<ICommunicationProtocolDocument> {
    Logger.info('CommunicationProtocol - repository - create');
    return CommunicationProtocolModel.create(data);
  }

  async find(query: GetCommunicationProtocolsDto): Promise<ICommunicationProtocolDocument[]> {
    Logger.info('CommunicationProtocol - repository - find');
    return CommunicationProtocolModel.find(query).exec();
  }

  async findById(id: string): Promise<ICommunicationProtocolDocument | null> {
    Logger.info('CommunicationProtocol - repository - findById');
    return CommunicationProtocolModel.findById(id).exec();
  }

  async update(id: string, data: UpdateCommunicationProtocolDto): Promise<ICommunicationProtocolDocument | null> {
    Logger.info('CommunicationProtocol - repository - update');
    return CommunicationProtocolModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<ICommunicationProtocolDocument | null> {
    Logger.info('CommunicationProtocol - repository - delete');
    return CommunicationProtocolModel.findByIdAndUpdate(id).exec();
  }

  async aggregate(pipeline: PipelineStage[]): Promise<ICommunicationProtocolDocument[]> {
    Logger.info('CommunicationProtocol - repository - aggregate');
    return CommunicationProtocolModel.aggregate(pipeline).exec();
  }
}

export default CommunicationProtocolRepository;
