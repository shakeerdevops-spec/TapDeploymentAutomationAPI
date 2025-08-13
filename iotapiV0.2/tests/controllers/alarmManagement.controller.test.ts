import {
  CREATE_ALARM_MANAGEMENT_REQ,
  DELETE_ALARM_MANAGEMENT_REQ_DATA,
  GET_ALARM_MANAGEMENT_DETAILS_REQ,
  GET_ALARM_MANAGEMENT_DETAILS_RESP,
  GET_ALARM_MANAGEMENT_RESPONSE,
  UPDATE_ALARM_MANAGEMENT_REQ_DATA,
} from '../mock/alarmManagement.mock';
import { Request, Response } from 'express';

import { ALARM_MANAGEMENT_RESPONSE_MESSAGES } from '../../src/constants/alarmManagement.constants';
import AlarmManagementController from '../../src/controllers/V1/alarmManagement.controller';
import AlarmManagementService from '../../src/services/alarmManagement.service';
import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';

jest.mock('../../src/services/alarmManagement.service.ts');

describe('AlarmManagementController', () => {
  let alarmManagementService: jest.Mocked<AlarmManagementService>;
  let alarmManagementController: AlarmManagementController;
  beforeEach(() => {
    alarmManagementService = new AlarmManagementService() as jest.Mocked<AlarmManagementService>;
    alarmManagementController = new AlarmManagementController(alarmManagementService);
  });

  describe('createAlarmManagement', () => {
    it('should create a alarmManagement  and return success', async () => {
      const req = CREATE_ALARM_MANAGEMENT_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createAlarmManagement = { id: '1', ...req.body };
      (alarmManagementService.createAlarmManagement as jest.Mock).mockResolvedValue(createAlarmManagement);

      await alarmManagementController.createAlarmManagement(req, res);

      expect(alarmManagementService.createAlarmManagement).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: ALARM_MANAGEMENT_RESPONSE_MESSAGES.CREATE_SUCCESS,
        data: createAlarmManagement,
        statusCode: 201,
      });
    });
  });

  describe('getAlarmManagement', () => {
    it('should return a list of alarmManagement ', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const AlarmManagement = GET_ALARM_MANAGEMENT_RESPONSE;
      (alarmManagementService.getAlarmManagement as jest.Mock).mockResolvedValue(AlarmManagement);

      await alarmManagementController.getAlarmManagement(req, res);

      expect(alarmManagementService.getAlarmManagement).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: AlarmManagement,
        count: AlarmManagement.length,
        statusCode: 200,
      });
    });
  });

  describe('getAlarmManagementById', () => {
    it('should return a alarmManagement  by ID', async () => {
      const req = GET_ALARM_MANAGEMENT_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const AlarmManagement = GET_ALARM_MANAGEMENT_DETAILS_RESP;
      (alarmManagementService.getAlarmManagementById as jest.Mock).mockResolvedValue(AlarmManagement);

      await alarmManagementController.getAlarmManagementById(req, res);

      expect(alarmManagementService.getAlarmManagementById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: AlarmManagement,
      });
    });

    it('should return 404 if alarmManagement  not found', async () => {
      const req = GET_ALARM_MANAGEMENT_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (alarmManagementService.getAlarmManagementById as jest.Mock).mockResolvedValue(null);

      await alarmManagementController.getAlarmManagementById(req, res);

      expect(alarmManagementService.getAlarmManagementById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: ALARM_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('updateAlarmManagement', () => {
    it('should update a alarmManagement and return success', async () => {
      const req = UPDATE_ALARM_MANAGEMENT_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;
      const updatedAlarmManagement = { id: '1', ...req.body };
      (alarmManagementService.updateAlarmManagement as jest.Mock).mockResolvedValue(updatedAlarmManagement);

      await alarmManagementController.updateAlarmManagement(req, res);

      expect(alarmManagementService.updateAlarmManagement).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: ALARM_MANAGEMENT_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        data: updatedAlarmManagement,
        statusCode: 201,
      });
    });

    it('should return 404 if alarmManagement  not found', async () => {
      const req = UPDATE_ALARM_MANAGEMENT_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (alarmManagementService.updateAlarmManagement as jest.Mock).mockResolvedValue(null);

      await alarmManagementController.updateAlarmManagement(req, res);

      expect(alarmManagementService.updateAlarmManagement).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: ALARM_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('deleteAlarmManagement', () => {
    it('should delete a alarmManagement   and return success', async () => {
      const req = DELETE_ALARM_MANAGEMENT_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (alarmManagementService.deleteAlarmManagement as jest.Mock).mockResolvedValue({ id: '1' });

      await alarmManagementController.deleteAlarmManagement(req, res);

      expect(alarmManagementService.deleteAlarmManagement).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        message: ALARM_MANAGEMENT_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
        data: '1',
        error: undefined,
        page: undefined,
        totalRecords: undefined,
      });
    });

    it('should return 404 if alarmManagement  not found', async () => {
      const req = DELETE_ALARM_MANAGEMENT_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (alarmManagementService.deleteAlarmManagement as jest.Mock).mockResolvedValue(null);

      await alarmManagementController.deleteAlarmManagement(req, res);

      expect(alarmManagementService.deleteAlarmManagement).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        message: ALARM_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND,
      });
    });
  });
});
