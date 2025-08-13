import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { ReportsService } from '@src/services';
import { TAG_HISTORY_RESPONSE_MESSAGES } from '@src/constants';

class ReportsController extends BaseController {
  private reportsService: ReportsService;
  constructor(reportsService: ReportsService = new ReportsService()) {
    super();
    this.reportsService = reportsService;
  }

  getReportsData = async (req: Request, res: Response): Promise<void> => {
    try {
      const tag = await this.reportsService.getReportsDataByConfigId(req.body);
      this.handleSuccess(res, tag);
    } catch (error) {
      this.handleError(res, 500, TAG_HISTORY_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default ReportsController;
