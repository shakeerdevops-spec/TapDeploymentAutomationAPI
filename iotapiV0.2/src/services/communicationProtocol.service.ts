import { CreateCommunicationProtocolDto, UpdateCommunicationProtocolDto } from '@src/validators';

import { CommunicationProtocolRepository } from '@src/repositories';
import { ICommunicationProtocol } from '@src/interfaces';
import Logger from '@src/common/logger/logger';
import { STATUSES } from '@src/constants';

class CommunicationProtocolService {
  private communicationProtocolRepository: CommunicationProtocolRepository;
  constructor(
    communicationProtocolRepository: CommunicationProtocolRepository = new CommunicationProtocolRepository(),
  ) {
    this.communicationProtocolRepository = communicationProtocolRepository;
  }

  public async createCommunicationProtocol(
    communicationProtocolData: CreateCommunicationProtocolDto,
  ): Promise<ICommunicationProtocol> {
    Logger.info('CommunicationProtocol - service - createCommunicationProtocol');
    return this.communicationProtocolRepository.create(communicationProtocolData);
  }

  public async getCommunicationProtocol(): Promise<ICommunicationProtocol[]> {
    Logger.info('CommunicationProtocol - service - getCommunicationProtocol');
    return this.communicationProtocolRepository.find({ status: STATUSES.ACTIVE });
  }

  public async getCommunicationProtocolById(id: string): Promise<ICommunicationProtocol | null> {
    Logger.info('CommunicationProtocol - service - getCommunicationProtocolById');
    return this.communicationProtocolRepository.findById(id);
  }

  public async updateCommunicationProtocol(
    protocol_id: string,
    updateData: UpdateCommunicationProtocolDto,
  ): Promise<ICommunicationProtocol | null> {
    Logger.info('CommunicationProtocol - service - updateCommunicationProtocol');
    return this.communicationProtocolRepository.update(protocol_id, updateData);
  }

  public async deleteCommunicationProtocol(id: string): Promise<ICommunicationProtocol | null> {
    Logger.info('CommunicationProtocol - service - deleteCommunicationProtocol');
    return this.communicationProtocolRepository.update(id, {
      status: STATUSES.INACTIVE,
    });
  }
}

export default CommunicationProtocolService;
