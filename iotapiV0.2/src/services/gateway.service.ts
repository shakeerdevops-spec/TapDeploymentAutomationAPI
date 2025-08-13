import { ConfigGatewayDto, CreateGatewayDto, GetGatewaysDto } from '@src/validators';

import { GatewayRepository } from '@src/repositories';
import { IGateway } from '@src/interfaces';
import { IUserDocument } from '@src/models/user.model';
import Logger from '@src/common/logger/logger';
import { Request } from 'express';
import { STATUSES } from '@src/constants';
import { configureGateway } from '@src/utils/gateway.utils';
import { getGatewaysAggregation } from '@src/aggregations';

class GatewayService {
  private gatewayRepository: GatewayRepository;

  constructor(gatewayRepository: GatewayRepository = new GatewayRepository()) {
    this.gatewayRepository = gatewayRepository;
  }
  public async createGateway(gatewayData: CreateGatewayDto): Promise<IGateway> {
    Logger.info('Gateway - service - createGateway');
    return this.gatewayRepository.create(gatewayData);
  }

  public async configureGateWay(configData: ConfigGatewayDto) {
    Logger.info('Gateway - service - configureGateway');
    const resp = await configureGateway(configData, this.gatewayRepository);
    return resp;
  }

  public async getClientGateways(req: Request): Promise<IGateway[]> {
    Logger.info('Gateway - service - getClientGateways');
    const user = req.user as unknown as IUserDocument;
    const clientId = user.clientId as unknown as string;
    const reqData = req.body as unknown as GetGatewaysDto;
    reqData.status = req.body.status || STATUSES.ACTIVE;
    reqData.clientId = clientId;
    const aggregation = getGatewaysAggregation(reqData);
    return this.gatewayRepository.aggregate(aggregation);
  }

  public async getGatewayById(gatewayId: string): Promise<IGateway | null> {
    Logger.info('Gateway - service - getGatewayById');
    return this.gatewayRepository.findById(gatewayId);
  }

  public async updateGateway(gatewayId: string, updateData: Partial<IGateway>): Promise<IGateway | null> {
    Logger.info('Gateway - service - updateGateway');
    return this.gatewayRepository.update(gatewayId, updateData);
  }

  public async deleteGateway(gatewayId: string): Promise<IGateway | null> {
    Logger.info('Gateway - service - deleteGateway');
    return this.gatewayRepository.update(gatewayId, { status: STATUSES.INACTIVE });
  }
}

export default GatewayService;
