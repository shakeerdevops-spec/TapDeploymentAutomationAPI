import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { LogService } from '@src/services';
import Logger from '@src/common/logger/logger';
import { PERMISSION_RESPONSE_MESSAGES } from '@src/constants';

class LogController extends BaseController {
  private logService: LogService;

  constructor(logService: LogService = new LogService()) {
    super();
    this.logService = logService;
  }

  createLog = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Log - controller - create');
    try {
      const log = await this.logService.createLog(req.body);
      this.handleCreated(res, log, PERMISSION_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };

  getLogs = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Log - controller - get');
    try {
      const logs = await this.logService.getLogs(req);
      this.handleSuccess(res, logs);
    } catch (error) {
      this.handleError(res, 500, PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };

  getLogById = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Log - controller - getById');
    try {
      const log = await this.logService.getLogById(req.params?.logId);
      if (log) {
        this.handleSuccess(res, log);
      } else {
        this.handleNotFound(res, PERMISSION_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default LogController;
