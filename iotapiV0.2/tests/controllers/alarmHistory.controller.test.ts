import {
  CREATE_ALARM_HISTORY_REQ,
  GET_ALARM_HISTORY_DETAILS_REQ,
  GET_ALARM_HISTORY_DETAILS_RESP,
  GET_ALARM_HISTORY_RESPONSE,
} from '../mock/alarmHistory.mock';
import { Request, Response } from 'express';

import { ALARM_HISTORY_RESPONSE_MESSAGES } from '../../src/constants/alarmHistory.constant';
import AlarmHistoryController from '../../src/controllers/V1/alarmHistory.controller';
import AlarmHistoryService from '../../src/services/alarmHistory.service';
import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';
import KafkaProducerFactory from '../../src/config/kafka/kafka';

jest.mock('../../src/services/alarmHistory.service.ts');

describe('AlarmHistoryController', () => {
  let alarmHistoryService: jest.Mocked<AlarmHistoryService>;
  let alarmHistoryController: AlarmHistoryController;
  let kafkaProducerFactory: KafkaProducerFactory;
  beforeAll(async () => {
    kafkaProducerFactory = new KafkaProducerFactory();
    await kafkaProducerFactory.start();
  });
  afterAll(async () => {
    await kafkaProducerFactory.shutdown();
  });
  beforeEach(() => {
    alarmHistoryService = new AlarmHistoryService() as jest.Mocked<AlarmHistoryService>;
    alarmHistoryController = new AlarmHistoryController(alarmHistoryService);
  });

  describe('createAlarmHistory', () => {
    it('should create a alarmHistory  and return success', async () => {
      const req = CREATE_ALARM_HISTORY_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createAlarmHistory = { id: '1', ...req.body };
      (alarmHistoryService.createAlarmHistory as jest.Mock).mockResolvedValue(createAlarmHistory);

      await alarmHistoryController.createAlarmHistory(req, res);

      expect(alarmHistoryService.createAlarmHistory).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: ALARM_HISTORY_RESPONSE_MESSAGES.CREATE_SUCCESS,
        data: createAlarmHistory,
        statusCode: 201,
      });
    });
  });

  describe('getAlarmHistory', () => {
    it('should return a list of alarmHistory ', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const AlarmHistory = GET_ALARM_HISTORY_RESPONSE;
      (alarmHistoryService.getAlarmHistory as jest.Mock).mockResolvedValue(AlarmHistory);

      await alarmHistoryController.getAlarmHistory(req, res);

      expect(alarmHistoryService.getAlarmHistory).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: AlarmHistory,
        count: AlarmHistory.length,
        statusCode: 200,
      });
    });
  });

  describe('getAlarmHistoryById', () => {
    it('should return a alarmHistory  by ID', async () => {
      const req = GET_ALARM_HISTORY_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const AlarmHistory = GET_ALARM_HISTORY_DETAILS_RESP;
      (alarmHistoryService.getAlarmHistoryById as jest.Mock).mockResolvedValue(AlarmHistory);

      await alarmHistoryController.getAlarmHistoryById(req, res);

      expect(alarmHistoryService.getAlarmHistoryById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: AlarmHistory,
      });
    });

    it('should return 404 if alarmHistory  not found', async () => {
      const req = GET_ALARM_HISTORY_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (alarmHistoryService.getAlarmHistoryById as jest.Mock).mockResolvedValue(null);

      await alarmHistoryController.getAlarmHistoryById(req, res);

      expect(alarmHistoryService.getAlarmHistoryById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: ALARM_HISTORY_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });
});
