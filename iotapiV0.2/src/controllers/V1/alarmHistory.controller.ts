import { Request, Response } from 'express';

import { ALARM_HISTORY_RESPONSE_MESSAGES } from '@src/constants';
import { AlarmHistoryService } from '@src/services';
import { BaseController } from './base.controller';
import { GetAlarmHistorysDto } from '@src/validators';

class AlarmHistoryController extends BaseController {
  private alarmHistoryService: AlarmHistoryService;
  constructor(alarmHistoryService: AlarmHistoryService = new AlarmHistoryService()) {
    super();
    this.alarmHistoryService = alarmHistoryService;
  }
  createAlarmHistory = async (req: Request, res: Response): Promise<void> => {
    try {
      const alarmHistory = await this.alarmHistoryService.createAlarmHistory(req.body);

      this.handleCreated(res, alarmHistory, ALARM_HISTORY_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, ALARM_HISTORY_RESPONSE_MESSAGES.ERROR);
    }
  };

  getAlarmHistory = async (req: Request, res: Response): Promise<void> => {
    try {
      const filters: GetAlarmHistorysDto = req.body;
      const alarmHistory = await this.alarmHistoryService.getAlarmHistory(filters);
      this.handleSuccess(res, alarmHistory);
    } catch (error) {
      console.log('🚀 ~ AlarmHistoryController ~ getAlarmHistory= ~ error:', error);
      this.handleError(res, 500, ALARM_HISTORY_RESPONSE_MESSAGES.ERROR);
    }
  };

  getAlarmHistoryById = async (req: Request, res: Response): Promise<void> => {
    try {
      const alarmHistory = await this.alarmHistoryService.getAlarmHistoryById(req.params.id);
      if (alarmHistory) {
        this.handleSuccess(res, alarmHistory);
      } else {
        this.handleNotFound(res, ALARM_HISTORY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, ALARM_HISTORY_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default AlarmHistoryController;
