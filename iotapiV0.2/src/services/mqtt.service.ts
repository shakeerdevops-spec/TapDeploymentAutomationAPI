import {
  ConnectionManagementRepository,
  DeviceRepository,
  GatewayRepository,
  LogRepository,
  TagRepository,
} from '@src/repositories';
import { InsertTagValueDto, WriteTagDataDto } from '@src/validators';
import { LOG_ACTIONS, LOG_MODULES, STATUSES, TOPICS } from '@src/constants';

import { IUser } from '@src/interfaces';
import Logger from '@src/common/logger/logger';
import { Request } from 'express';
import TagUtilities from '@src/utils/tagUtilities';
import { publishMasterDataToGateway } from '@src/utils/mqtt.utils';

class MqttService {
  private gatewayRepository: GatewayRepository;
  private connectionsRepository: ConnectionManagementRepository;
  private tagUtilities: TagUtilities;
  private logRepository: LogRepository;
  private tagRepository: TagRepository;
  private deviceRepository: DeviceRepository;
  private devices: any = {};

  constructor(
    gatewayRepository: GatewayRepository = new GatewayRepository(),
    connectionsRepository: ConnectionManagementRepository = new ConnectionManagementRepository(),
    tagUtilities: TagUtilities = new TagUtilities(),
    logRepository: LogRepository = new LogRepository(),
    tagRepository: TagRepository = new TagRepository(),
    deviceRepository: DeviceRepository = new DeviceRepository(),
  ) {
    this.tagUtilities = tagUtilities;
    this.gatewayRepository = gatewayRepository;
    this.connectionsRepository = connectionsRepository;
    this.logRepository = logRepository;
    this.tagRepository = tagRepository;
    this.deviceRepository = deviceRepository;
  }

  public async handleMqttMessage(topic: string, message: Buffer) {
    Logger.info('Mqtt - service - handleMqttMessage');
    try {
      const action = topic.split('/')[2];
      const receivedData = JSON.parse(message.toString());
      switch (action) {
        case TOPICS.READ_DATA: {
          if (receivedData?.status === STATUSES.ACTIVE) {
            const data = receivedData.data as unknown as InsertTagValueDto[];
            this.tagUtilities.handleMQTTData(data);
            if (data.length > 0) {
              if (this.devices[data[0].deviceId] === STATUSES.INACTIVE) {
                this.connectionsRepository.updateOne({ deviceId: data[0].deviceId }, { $set: { isConnected: true } });
              }
              this.devices[data[0].deviceId] = STATUSES.ACTIVE;
            }
          } else {
            const deviceId = receivedData.deviceId;
            if (this.devices[deviceId] === STATUSES.ACTIVE) {
              this.connectionsRepository.updateOne({ deviceId: deviceId }, { $set: { isConnected: false } });
            }
            this.devices[deviceId] = STATUSES.INACTIVE;
          }
          break;
        }
        // checking client(gateway) status
        case TOPICS.CLIENT_CONNECTION_STATUS.split('/')[2]: {
          if (receivedData.status === STATUSES.CONNECTED) {
            await this.gatewayRepository.updateOne(
              { gatewayKey: receivedData.gatewayKey },
              { $set: { isActive: true } },
            );
            await this.connectionsRepository.updateMany({ gatewayId: receivedData.gatewayId }, { isConnected: true });
          } else {
            await this.gatewayRepository.updateOne(
              { gatewayKey: receivedData.gatewayKey },
              { $set: { isActive: false } },
            );
            await this.connectionsRepository.updateMany({ gatewayId: receivedData.gatewayId }, { isConnected: false });
          }
          break;
        }
      }
    } catch (e) {
      Logger.error(`MqttService - service - error ${e}`);
    }
  }

  public async writeTagData(req: Request) {
    Logger.info('Mqtt - service - writeTagData');
    const writeData: WriteTagDataDto = req.body;
    const user = req.user as unknown as IUser;
    const deviceDetails = await this.connectionsRepository.find({ deviceId: writeData.deviceId });
    if (deviceDetails) {
      const gatewayId = deviceDetails[0].gatewayId as unknown as string;
      this.gatewayRepository.findById(gatewayId).then(async (gatewayDetails) => {
        if (gatewayDetails) {
          publishMasterDataToGateway({
            clientId: user.clientId as unknown as string,
            topic: TOPICS.WRITE_DATA,
            operation: 'write',
            reqData: writeData,
            gatewayKey: gatewayDetails.gatewayKey,
            id: '',
          });
        }
      });
    }

    // Logging tag write operation
    this.tagRepository.findById(writeData.tagId).then(async (tagDetails) => {
      if (tagDetails) {
        const deviceDetails = await this.deviceRepository.findById(writeData.deviceId);
        if (deviceDetails) {
          const logData = {
            clientId: user.clientId as unknown as string,
            description: `${user.fullName}(${user.userId}) has adjusted the ${tagDetails.name} value on ${deviceDetails.name} from ${writeData.previousValue} to ${writeData.value}`,
            action: LOG_ACTIONS.WRITE,
            module: LOG_MODULES.TAG,
          };
          await this.logRepository.create(logData);
        }
      }
    });
  }
}

export default MqttService;
