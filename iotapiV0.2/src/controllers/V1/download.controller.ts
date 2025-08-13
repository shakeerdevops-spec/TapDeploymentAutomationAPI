import { DOWNLOAD_RESPONSE_MESSAGES, HttpStatusCodes } from '@src/constants';
import { DownloadAlarmHistoryDTO, DownloadReportsDTO } from '@src/validators';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { DownloadService } from '@src/services';
import fs from 'fs';

class DownloadController extends BaseController {
  private downloadService: DownloadService;
  constructor(downloadService: DownloadService = new DownloadService()) {
    super();
    this.downloadService = downloadService;
  }

  generateTagsReport = async (req: Request, res: Response) => {
    try {
      const reqQuery = req.query as unknown as DownloadReportsDTO;
      const filePath = await this.downloadService.generateTagsReport(reqQuery);
      if (filePath) {
        return res.download(filePath, (err) => {
          if (err) {
            this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DOWNLOAD_RESPONSE_MESSAGES.ERROR);
          }
          fs.unlinkSync(filePath);
        });
      } else {
        this.handleNotFound(res, DOWNLOAD_RESPONSE_MESSAGES.REPORTS_NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DOWNLOAD_RESPONSE_MESSAGES.ERROR);
    }
  };
  downloadAlarmHistory = async (req: Request, res: Response) => {
    try {
      const reqQuery = req.query as unknown as DownloadAlarmHistoryDTO;
      const filePath = await this.downloadService.downloadAlarmHistory(reqQuery);
      if (filePath) {
        return res.download(filePath, (err) => {
          if (err) {
            this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DOWNLOAD_RESPONSE_MESSAGES.ERROR);
          }
          fs.unlinkSync(filePath);
        });
      } else {
        this.handleNotFound(res, DOWNLOAD_RESPONSE_MESSAGES.REPORTS_NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DOWNLOAD_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default DownloadController;
