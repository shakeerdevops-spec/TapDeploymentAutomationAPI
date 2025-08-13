import { CRUD_OPERATIONS, DEVICE_STATUSES, STATUSES, TOPICS } from '@src/constants';
import {
  CommunicationProtocolRepository,
  ConnectionManagementRepository,
  DeviceRepository,
  GatewayRepository,
} from '@src/repositories';
import {
  CreateConnectionManagementDto,
  GetConnectionManagementsDto,
  UpdateConnectionManagementDto,
} from '@src/validators';
import { IConnectionManagement, ITestConnection, IUser } from '@src/interfaces';

import { IConnectionManagementDocument } from '@src/models/connectionManagement.model';
import Logger from '@src/common/logger/logger';
import { MqttClient } from 'mqtt';
import { Request } from 'express';
import { getConnectionsAggregation } from '@src/aggregations';
import { handleConnectionStatusCheck } from '@src/utils/connection.utils';
import mqttClient from '@src/mqttClient';
import { publishMasterDataToGateway } from '@src/utils/mqtt.utils';

class ConnectionManagementService {
  private connectionManagementRepository: ConnectionManagementRepository;
  private gatewayRepository: GatewayRepository;
  private communicationProtocolRepository: CommunicationProtocolRepository;
  private deviceRepository: DeviceRepository;

  constructor(
    connectionManagementRepository: ConnectionManagementRepository = new ConnectionManagementRepository(),
    communicationProtocolRepository: CommunicationProtocolRepository = new CommunicationProtocolRepository(),
    gatewayRepository: GatewayRepository = new GatewayRepository(),
    deviceRepository: DeviceRepository = new DeviceRepository(),
  ) {
    this.connectionManagementRepository = connectionManagementRepository;
    this.gatewayRepository = gatewayRepository;
    this.communicationProtocolRepository = communicationProtocolRepository;
    this.deviceRepository = deviceRepository;
  }

  public async createConnectionManagement(req: Request): Promise<IConnectionManagement> {
    Logger.info('ConnectionManagement - service - create');
    const connectionManagementData: CreateConnectionManagementDto = req.body;
    const resp = await this.connectionManagementRepository.create(connectionManagementData);
    if (connectionManagementData.deviceId) {
      await this.deviceRepository.update(connectionManagementData.deviceId, { isConnected: DEVICE_STATUSES.CONNECTED });
    }
    const user: IUser = req.user as unknown as IUser;

    // publishing connection details to gateway
    const gatewayId = resp.gatewayId as unknown as string;
    this.publishConnectionDetailsToGateway({
      gatewayId,
      user,
      operation: CRUD_OPERATIONS.CREATE,
      reqData: { ...connectionManagementData, _id: resp.id },
    });

    return resp;
  }

  public async testConnection(req: Request): Promise<ITestConnection | null> {
    Logger.info('ConnectionManagement - service - testConnection');
    const connectionId: string = req.query.id as unknown as string;
    const user: IUser = req.user as unknown as IUser;
    const connectionDetails = await this.connectionManagementRepository.findById(connectionId);
    const mqttClientRef = mqttClient.getNewMqttInstance();
    if (connectionDetails) {
      const gatewayId = connectionDetails.gatewayId as unknown as string;
      this.publishConnectionDetailsToGateway(
        {
          gatewayId,
          user,
          operation: '',
          reqData: { connectionManagementId: connectionId },
          topic: TOPICS.TEST_CONNECTION,
        },
        mqttClientRef,
      );
    }

    const response = await handleConnectionStatusCheck(
      {
        user,
        connectionId,
        connectionManagementRepository: this.connectionManagementRepository,
        connectionDetails,
      },
      mqttClientRef,
    );
    return response;
  }

  public async getConnectionManagement(req: GetConnectionManagementsDto): Promise<IConnectionManagementDocument[]> {
    Logger.info('ConnectionManagement - service - getAll');
    const aggregation = getConnectionsAggregation(req);
    return this.connectionManagementRepository.aggregate(aggregation);
  }

  public async getConnectionManagementById(id: string): Promise<IConnectionManagement | null> {
    Logger.info('ConnectionManagement - service - getById');
    return this.connectionManagementRepository.findById(id);
  }

  public async updateConnectionManagement(req: Request): Promise<IConnectionManagement | null> {
    Logger.info('ConnectionManagement - service - update');
    const connectionManagementId = req.params.id;
    const updateData: UpdateConnectionManagementDto = req.body;
    const user: IUser = req.user as unknown as IUser;

    const resp = await this.connectionManagementRepository.update(connectionManagementId, updateData);

    // publishing connection details to gateway
    if (resp) {
      const gatewayId = resp.gatewayId as unknown as string;
      this.publishConnectionDetailsToGateway({
        gatewayId,
        user,
        operation: CRUD_OPERATIONS.UPDATE,
        reqData: updateData,
        connectionId: connectionManagementId,
      });
    }
    return resp;
  }

  public async deleteConnectionManagement(req: Request): Promise<IConnectionManagement | null> {
    Logger.info('ConnectionManagement - service - delete');
    const id: string = req.params.id;
    const user: IUser = req.user as unknown as IUser;

    const resp = await this.connectionManagementRepository.update(id, {
      status: STATUSES.INACTIVE,
    });

    // publishing connection details to gateway
    if (resp) {
      const gatewayId = resp.gatewayId as unknown as string;
      this.publishConnectionDetailsToGateway({
        gatewayId,
        user,
        operation: CRUD_OPERATIONS.DELETE,
        connectionId: id,
      });
    }
    return resp;
  }

  public async publishConnectionDetailsToGateway(
    data: {
      gatewayId: string;
      user: IUser;
      operation: string;
      reqData?: any;
      connectionId?: string;
      topic?: string;
    },
    mqttClientRef?: MqttClient,
  ) {
    Logger.info('ConnectionManagement - service - publishConnectionDetailsToGateway');
    const { gatewayId, user, operation, reqData, connectionId, topic = TOPICS.CONNECTION_MANAGEMENT } = data;
    let updatedReqData = reqData;
    if (reqData?.communicationProtocolId) {
      const resp = await this.communicationProtocolRepository.findById(reqData?.communicationProtocolId);
      if (resp) {
        updatedReqData.protocolName = resp.name;
      }
    }
    this.gatewayRepository
      .findById(gatewayId)
      .then((gatewayDetails) => {
        if (gatewayDetails) {
          const clientId = user.clientId as unknown as string;
          publishMasterDataToGateway(
            {
              clientId,
              topic: topic,
              operation,
              reqData,
              gatewayKey: gatewayDetails.gatewayKey,
              id: connectionId as string,
            },
            mqttClientRef,
          );
        }
      })
      .catch((error) => {
        Logger.error(`DeviceService ~ createDevice ~ error:${error}`);
      });
  }
}

export default ConnectionManagementService;
