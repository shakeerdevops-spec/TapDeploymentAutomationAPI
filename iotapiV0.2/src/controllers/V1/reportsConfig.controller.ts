import { HttpStatusCodes, REPORTS_CONFIG_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { ReportsConfigService } from '@src/services';

class ReportsConfigController extends BaseController {
  private reportsConfigService: ReportsConfigService;
  constructor(reportsConfigService: ReportsConfigService = new ReportsConfigService()) {
    super();
    this.reportsConfigService = reportsConfigService;
  }
  createReportsConfig = async (req: Request, res: Response): Promise<void> => {
    try {
      const ReportsConfig = await this.reportsConfigService.createReportsConfig(req.body);

      this.handleCreated(res, ReportsConfig, REPORTS_CONFIG_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, REPORTS_CONFIG_RESPONSE_MESSAGES.ERROR);
    }
  };

  getReportsConfig = async (req: Request, res: Response): Promise<void> => {
    try {
      const reportsConfig = await this.reportsConfigService.getReportsConfig(req);
      this.handleSuccess(res, reportsConfig);
    } catch (error) {
      this.handleError(res, 500, REPORTS_CONFIG_RESPONSE_MESSAGES.ERROR);
    }
  };

  getReportsConfigById = async (req: Request, res: Response): Promise<void> => {
    try {
      const ReportsConfig = await this.reportsConfigService.getReportsConfigById(req.params.id);
      if (ReportsConfig) {
        this.handleSuccess(res, ReportsConfig);
      } else {
        this.handleNotFound(res, REPORTS_CONFIG_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, REPORTS_CONFIG_RESPONSE_MESSAGES.ERROR);
    }
  };
  updateReportsConfig = async (req: Request, res: Response): Promise<void> => {
    try {
      const ReportsConfig = await this.reportsConfigService.updateReportsConfig(req.params.id, req.body);
      if (ReportsConfig) {
        this.handleCreated(res, ReportsConfig, REPORTS_CONFIG_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, REPORTS_CONFIG_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, REPORTS_CONFIG_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteReportsConfig = async (req: Request, res: Response): Promise<void> => {
    try {
      const ReportsConfig = await this.reportsConfigService.deleteReportsConfig(req.params.id);
      if (ReportsConfig) {
        this.handleSuccess(res, req.params.id, HttpStatusCodes.OK, REPORTS_CONFIG_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        res.status(HttpStatusCodes.NOT_FOUND).json({ message: REPORTS_CONFIG_RESPONSE_MESSAGES.NOT_FOUND });
      }
    } catch (error) {
      this.handleError(res, 500, REPORTS_CONFIG_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default ReportsConfigController;
