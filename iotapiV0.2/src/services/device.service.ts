import { CreateDeviceDto, GetDevicesDto, UpdateDeviceDto } from '@src/validators';
import { DEVICE_STATUSES, STATUSES, TOPICS } from '@src/constants';
import { DeviceRepository, GatewayRepository } from '@src/repositories';
import { IDevice, IUser } from '@src/interfaces';

import { ConnectionManagementService } from '@src/services';
import { IUserDocument } from '@src/models/user.model';
import Logger from '@src/common/logger/logger';
import { Request } from 'express';
import { getDevicesAggregation } from '@src/aggregations/device.aggregation';
import { publishMasterDataToGateway } from '@src/utils/mqtt.utils';

class DeviceService {
  private deviceRepository: DeviceRepository;
  private gatewayRepository: GatewayRepository;
  private connectionsService: ConnectionManagementService;
  constructor(
    deviceRepository: DeviceRepository = new DeviceRepository(),
    gatewayRepository: GatewayRepository = new GatewayRepository(),
    connectionsService: ConnectionManagementService = new ConnectionManagementService(),
  ) {
    this.deviceRepository = deviceRepository;
    this.gatewayRepository = gatewayRepository;
    this.connectionsService = connectionsService;
  }

  public async createDevice(req: Request): Promise<IDevice> {
    Logger.info('Device - service - createDevice');
    const deviceData: CreateDeviceDto = req.body;
    const resp = await this.deviceRepository.create(deviceData);
    return resp;
  }

  public async getDevices(req: Request): Promise<IDevice[]> {
    Logger.info('Device - service - getDevices');
    const { clientId } = req.user as unknown as IUserDocument;
    const reqQuery = req.body as unknown as GetDevicesDto;

    if (clientId) {
      reqQuery.clientId = clientId as unknown as string;
    }

    reqQuery.status = reqQuery.status || STATUSES.ACTIVE;
    const aggregation = getDevicesAggregation(reqQuery);
    return this.deviceRepository.aggregate(aggregation);
  }

  public async getNotConnectedDevices(req: Request): Promise<IDevice[]> {
    Logger.info('Device - service - getNotConnectedDevices');
    const { clientId } = req.user as unknown as IUserDocument;
    const { search, status = STATUSES.ACTIVE } = req.query as GetDevicesDto;
    const reqQuery: Record<string, any> = {
      clientId,
      status: status,
      isConnected: DEVICE_STATUSES.NOT_CONNECTED,
    };

    if (search) {
      const searchVal = search.trim();
      if (searchVal) {
        reqQuery.$or = [
          { name: { $regex: searchVal, $options: 'i' } },
          { ipAddress: { $regex: searchVal, $options: 'i' } },
        ];
      }
    }
    return this.deviceRepository.find(reqQuery);
  }

  public async getDeviceById(deviceId: string): Promise<IDevice | null> {
    Logger.info('Device - service - getDeviceById');
    return this.deviceRepository.findById(deviceId);
  }

  public async updateDevice(req: Request): Promise<IDevice | null> {
    Logger.info('Device - service - updateDevice');
    const deviceId = req.params.deviceId;
    const updateData: UpdateDeviceDto = req.body;

    const resp = await this.deviceRepository.update(deviceId, updateData);
    const connections = await this.connectionsService.getConnectionManagement({ deviceId });
    if (connections?.length > 0) {
      req.params = { id: connections[0].id };
      req.body = { ipAddress: updateData.ipAddress };
      this.connectionsService.updateConnectionManagement(req);
    }
    return resp;
  }

  public async deleteDevice(req: Request): Promise<IDevice | null> {
    Logger.info('Device - service - deleteDevice');
    const deviceId = req.params.deviceId;
    const resp = await this.deviceRepository.update(deviceId, { status: STATUSES.INACTIVE });
    return resp;
  }

  public async publishDeviceDetailsToGateway(data: {
    gatewayId: string;
    user: IUser;
    operation: string;
    reqData?: any;
    deviceId?: string;
  }) {
    Logger.info('Device - service - publishDeviceDetailsToGateway');
    const { gatewayId, user, operation, reqData, deviceId } = data;
    this.gatewayRepository
      .findById(gatewayId)
      .then((gatewayDetails) => {
        if (gatewayDetails) {
          const clientId = user.clientId as unknown as string;
          publishMasterDataToGateway({
            clientId,
            topic: TOPICS.DEVICE_MANAGEMENT,
            operation,
            reqData,
            gatewayKey: gatewayDetails.gatewayKey,
            id: deviceId as string,
          });
        }
      })
      .catch((error) => {
        Logger.error(`DeviceService ~ createDevice ~ error:${error}`);
      });
  }
}

export default DeviceService;
