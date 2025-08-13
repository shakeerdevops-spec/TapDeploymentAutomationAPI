import { Request, Response } from 'express';

import TagHistoryController from '../../src/controllers/V1/tagHistory.controller';
import TagHistoryService from '../../src/services/tagHistory.service';

jest.mock('../../src/services/tagHistory.service.ts');
jest.mock('kafkajs', () => {
  return {
    Kafka: jest.fn().mockImplementation(() => ({
      producer: jest.fn().mockReturnValue({
        connect: jest.fn(),
        disconnect: jest.fn(),
        send: jest.fn(),
      }),
    })),
  };
});

describe('TagHistoryController', () => {
  let controller: TagHistoryController;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    controller = new TagHistoryController();
    mockResponse = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis(),
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getTagsChartData', () => {
    it('should return tag chart data successfully', async () => {
      mockRequest = {
        body: {
          startDate: '2023-01-01',
          endDate: '2023-12-31',
        },
      } as Request;

      const mockData = [{ address: '40001', average: 10, date: '01-2023' }];
      (TagHistoryService.prototype.getTagsChartData as jest.Mock).mockResolvedValue(mockData);

      await controller.getTagsChartData(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.json).toHaveBeenCalledWith({
        count: 1,
        data: mockData,
        error: undefined,
        message: undefined,
        page: undefined,
        statusCode: 200,
        totalRecords: undefined,
      });
      expect(mockResponse.status).not.toHaveBeenCalledWith(500);
    });

    it('should handle errors', async () => {
      mockRequest = {
        body: {},
      } as Request;

      (TagHistoryService.prototype.getTagsChartData as jest.Mock).mockRejectedValue(new Error('Error'));

      await controller.getTagsChartData(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith({
        data: null,
        error: undefined,
        message: 'An error occurred',
        page: undefined,
        statusCode: 500,
        totalRecords: undefined,
      });
    });
  });
});
