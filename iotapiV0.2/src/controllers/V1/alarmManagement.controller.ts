import { ALARM_MANAGEMENT_RESPONSE_MESSAGES, HttpStatusCodes } from '@src/constants';
import { Request, Response } from 'express';

import { AlarmManagementService } from '@src/services';
import { BaseController } from './base.controller';

class AlarmManagementController extends BaseController {
  private alarmManagementService: AlarmManagementService;
  constructor(alarmManagementService: AlarmManagementService = new AlarmManagementService()) {
    super();
    this.alarmManagementService = alarmManagementService;
  }
  createAlarmManagement = async (req: Request, res: Response): Promise<void> => {
    try {
      const alarmManagement = await this.alarmManagementService.createAlarmManagement(req.body);

      this.handleCreated(res, alarmManagement, ALARM_MANAGEMENT_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, ALARM_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  getAlarmManagement = async (_req: Request, res: Response): Promise<void> => {
    try {
      const alarmManagement = await this.alarmManagementService.getAlarmManagement();
      this.handleSuccess(res, alarmManagement);
    } catch (error) {
      this.handleError(res, 500, ALARM_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };
  getAlarmManagementById = async (req: Request, res: Response): Promise<void> => {
    try {
      const alarmManagement = await this.alarmManagementService.getAlarmManagementById(req.params.id);
      if (alarmManagement) {
        this.handleSuccess(res, alarmManagement);
      } else {
        this.handleNotFound(res, ALARM_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, ALARM_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  getAlarmRecipientsList = async (_req: Request, res: Response): Promise<void> => {
    try {
      const recipients = await this.alarmManagementService.getAlarmManagement();
      this.handleSuccess(res, recipients);
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, 'An error occurred while fetching alarm recipients.');
    }
  };

  updateAlarmManagement = async (req: Request, res: Response): Promise<void> => {
    try {
      const alarmManagement = await this.alarmManagementService.updateAlarmManagement(req.params.id, req.body);
      if (alarmManagement) {
        this.handleCreated(res, alarmManagement, ALARM_MANAGEMENT_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, ALARM_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, ALARM_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteAlarmManagement = async (req: Request, res: Response): Promise<void> => {
    try {
      const alarmManagement = await this.alarmManagementService.deleteAlarmManagement(req.params.id);
      if (alarmManagement) {
        this.handleSuccess(res, req.params.id, HttpStatusCodes.OK, ALARM_MANAGEMENT_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        res.status(HttpStatusCodes.NOT_FOUND).json({ message: ALARM_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND });
      }
    } catch (error) {
      this.handleError(res, 500, ALARM_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default AlarmManagementController;
