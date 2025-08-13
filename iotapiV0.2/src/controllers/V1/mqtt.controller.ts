import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { MqttService } from '@src/services';
import { TAG_RESPONSE_MESSAGES } from '@src/constants';

class MqttController extends BaseController {
  private mqttService: MqttService;

  constructor(mqttService: MqttService = new MqttService()) {
    super();
    this.mqttService = mqttService;
  }

  writeTagData = async (req: Request, res: Response): Promise<void> => {
    try {
      const notificationType = await this.mqttService.writeTagData(req);
      this.handleSuccess(res, notificationType, 200, TAG_RESPONSE_MESSAGES.WRITE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, TAG_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default MqttController;
