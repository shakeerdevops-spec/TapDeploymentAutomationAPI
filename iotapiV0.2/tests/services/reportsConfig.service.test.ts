import {
  CREATE_REPORT_CONFIG_DATA,
  GET_REPORT_CONFIG_DETAILS_RESPONSE,
  GET_REPORT_CONFIG_QUERY,
  REPORT_CONFIG_ID,
} from '../mock';

import { CreateReportsConfigDto } from '../../src/validators/reportsConfig.validator';
import { IReportConfigDocument } from '../../src/models/reportsConfig.model';
import { ObjectId } from 'mongodb';
import ReportConfigRepository from '../../src/repositories/reportsConfig.repository';
import ReportConfigService from '../../src/services/reportsConfig.service';

jest.mock('../../src/repositories/reportsConfig.repository.ts');

describe('ReportConfigService', () => {
  let reportConfigService: ReportConfigService;
  let reportConfigRepository: jest.Mocked<ReportConfigRepository>;

  beforeEach(() => {
    jest.resetAllMocks();
    reportConfigRepository = new ReportConfigRepository() as jest.Mocked<ReportConfigRepository>;
    reportConfigService = new ReportConfigService(reportConfigRepository);
  });

  describe('createReportConfig', () => {
    it('should create a report config successfully', async () => {
      const reportConfigData = CREATE_REPORT_CONFIG_DATA as CreateReportsConfigDto;
      const createdReportConfig = {
        id: REPORT_CONFIG_ID,
        ...reportConfigData,
        startTime: new Date(reportConfigData.startTime).toISOString(),
        endTime: reportConfigData.endTime ? new Date(reportConfigData.endTime).toISOString() : undefined,
      };
      (reportConfigRepository.createReportsConfig as jest.Mock).mockResolvedValue(createdReportConfig);

      const result = await reportConfigService.createReportsConfig(reportConfigData);

      // Assertion for the called arguments, ensuring startTime and endTime are ISO formatted
      expect(reportConfigRepository.createReportsConfig).toHaveBeenCalledWith({
        ...reportConfigData,
        startTime: new Date(reportConfigData.startTime),
        endTime: reportConfigData.endTime ? new Date(reportConfigData.endTime) : undefined,
      });

      // Assertion for the result returned from the service
      expect(result).toEqual(createdReportConfig);
    });

    it('should create an report config successfully', async () => {
      const reportConfigData = CREATE_REPORT_CONFIG_DATA as CreateReportsConfigDto;

      const createdReportConfigData = {
        REPORT_CONFIG_ID,
        ...reportConfigData,
      };

      (reportConfigRepository.createReportsConfig as jest.Mock).mockResolvedValue(createdReportConfigData);

      const result = await reportConfigService.createReportsConfig(reportConfigData);

      // Assertion for the called arguments, ensuring startTime and endTime are ISO formatted
      // Updated expected object in test
      expect(reportConfigRepository.createReportsConfig).toHaveBeenCalledWith({
        ...reportConfigData,
        startTime: new Date(reportConfigData.startTime),
        endTime: reportConfigData.endTime ? new Date(reportConfigData.endTime) : undefined,
      });

      // Assertion for the result returned from the service
      expect(result).toEqual(createdReportConfigData);
    });
  });

  describe('getReportConfig', () => {
    it('should return a list of report configs', async () => {
      const query = GET_REPORT_CONFIG_QUERY;

      const isFindingTotalRecords = false;

      const expectedResponse: IReportConfigDocument[] = [
        {
          clientId: new ObjectId('507f191e810c19729de860ea'),
          startTime: new Date('2024-11-01T00:00:00.000Z'),
          endTime: new Date('2024-11-07T23:59:59.000Z'),
          interval: 30,
          status: 'active',
          $assertPopulated: jest.fn(),
          $clearModifiedPaths: jest.fn(),
          $clone: jest.fn(),
          $createModifiedPathsSnapshot: jest.fn(),
        } as unknown as IReportConfigDocument,
      ];

      reportConfigRepository.aggregate.mockResolvedValue(expectedResponse);

      const result = await reportConfigService.getReportsConfig(query, isFindingTotalRecords);

      const expectedPipeline = [
        {
          $match: {
            startTime: {
              $gte: new Date(query.startDate + 'T' + query.startTime),
              $lte: new Date(query.endDate + 'T' + query.endTime),
            },
          },
        },
        { $skip: query.page * query.limit },
        { $limit: query.limit },
      ];

      expect(reportConfigRepository.aggregate).toHaveBeenCalled();
      expect(reportConfigRepository.aggregate).toHaveBeenCalledWith(expect.arrayContaining(expectedPipeline));
      expect(result).toEqual(expectedResponse);
    });
  });

  describe('getReportConfigById', () => {
    it('should return a report config by ID', async () => {
      const reportConfigId = REPORT_CONFIG_ID as string;
      const reportConfigDetails = GET_REPORT_CONFIG_DETAILS_RESPONSE as Partial<IReportConfigDocument>;

      (reportConfigRepository.findById as jest.Mock).mockResolvedValue(reportConfigDetails as IReportConfigDocument);

      const result = await reportConfigService.getReportsConfigById(reportConfigId);

      expect(reportConfigRepository.findById).toHaveBeenCalledWith(reportConfigId);
      expect(result).toEqual(reportConfigDetails);
    });

    it('should return null if report config not found', async () => {
      const reportConfigId = REPORT_CONFIG_ID as string;

      (reportConfigRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await reportConfigService.getReportsConfigById(reportConfigId);

      expect(reportConfigRepository.findById).toHaveBeenCalledWith(reportConfigId);
      expect(result).toBeNull();
    });
  });

  describe('updateReportsConfig', () => {
    it('should update a report config', async () => {
      const updateData = { status: 'inactive' };
      const updatedReportConfig = { ...GET_REPORT_CONFIG_DETAILS_RESPONSE, ...updateData };

      (reportConfigRepository.updateReportsConfig as jest.Mock).mockResolvedValue(updatedReportConfig);

      const result = await reportConfigService.updateReportsConfig(REPORT_CONFIG_ID, updateData);

      expect(reportConfigRepository.updateReportsConfig).toHaveBeenCalledWith(REPORT_CONFIG_ID, updateData);
      expect(result).toEqual(updatedReportConfig);
    });
  });

  describe('deleteReportsConfig', () => {
    it('should mark the report config as inactive', async () => {
      const deletedReportConfig = { ...GET_REPORT_CONFIG_DETAILS_RESPONSE, status: 'inactive' };

      (reportConfigRepository.updateReportsConfig as jest.Mock).mockResolvedValue(deletedReportConfig);

      const result = await reportConfigService.deleteReportsConfig(REPORT_CONFIG_ID);

      expect(reportConfigRepository.updateReportsConfig).toHaveBeenCalledWith(REPORT_CONFIG_ID, { status: 'inactive' });
      expect(result).toEqual(deletedReportConfig);
    });
  });
});
