import {
  CREATE_REPORT_CONFIG_REQ,
  GET_REPORT_CONFIG_DETAILS_REQ,
  GET_REPORT_CONFIG_DETAILS_RESPONSE,
  GET_REPORT_CONFIG_RESPONSE,
} from '../mock';
import { Request, Response } from 'express';

import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';
import { REPORTS_CONFIG_RESPONSE_MESSAGES } from '../../src/constants';
import ReportConfigController from '../../src/controllers/V1/reportsConfig.controller';
import ReportConfigService from '../../src/services/reportsConfig.service';

jest.mock('../../src/services/reportsConfig.service.ts');

describe('ReportConfigController', () => {
  let reportConfigService: jest.Mocked<ReportConfigService>;
  let reportConfigController: ReportConfigController;

  beforeEach(() => {
    reportConfigService = new ReportConfigService() as jest.Mocked<ReportConfigService>;
    reportConfigController = new ReportConfigController(reportConfigService);
  });

  describe('createReportConfig', () => {
    it('should create a report config and return success', async () => {
      const req = CREATE_REPORT_CONFIG_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createReportConfig = { id: '1', ...req.body };
      (reportConfigService.createReportsConfig as jest.Mock).mockResolvedValue(createReportConfig);

      await reportConfigController.createReportsConfig(req, res);

      expect(reportConfigService.createReportsConfig).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: REPORTS_CONFIG_RESPONSE_MESSAGES.CREATE_SUCCESS,
        data: createReportConfig,
        statusCode: 201,
      });
    });
  });

  describe('getReportConfig', () => {
    it('should get report config list', async () => {
      const req = { query: {} } as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;
      const reportConfig = GET_REPORT_CONFIG_RESPONSE;
      (reportConfigService.getReportsConfig as jest.Mock).mockResolvedValue(reportConfig);

      await reportConfigController.getReportsConfig(req, res);
      expect(reportConfigService.getReportsConfig).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({ data: reportConfig, count: reportConfig.length, statusCode: 200 });
    });
  });

  describe('getReportConfigById', () => {
    it('should return a report config by ID', async () => {
      const req = GET_REPORT_CONFIG_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const reportConfigDetails = GET_REPORT_CONFIG_DETAILS_RESPONSE;
      (reportConfigService.getReportsConfigById as jest.Mock).mockResolvedValue(reportConfigDetails);

      await reportConfigController.getReportsConfigById(req, res);

      expect(reportConfigService.getReportsConfigById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: reportConfigDetails,
      });
    });

    it('should return 404 if report config not found', async () => {
      const req = GET_REPORT_CONFIG_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (reportConfigService.getReportsConfigById as jest.Mock).mockResolvedValue(null);

      await reportConfigController.getReportsConfigById(req, res);

      expect(reportConfigService.getReportsConfigById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: REPORTS_CONFIG_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });
});
