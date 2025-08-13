import {
  CREATE_CONNECTION_MANAGEMENT_REQ,
  DELETE_CONNECTION_MANAGEMENT_REQ_DATA,
  GET_CONNECTION_MANAGEMENT_DETAILS_REQ,
  GET_CONNECTION_MANAGEMENT_DETAILS_RESP,
  GET_CONNECTION_MANAGEMENT_RESPONSE,
  UPDATE_CONNECTION_MANAGEMENT_REQ_DATA,
} from '../mock/connectionManagement.mock';
import { Request, Response } from 'express';

import { CONNECTION_MANAGEMENT_RESPONSE_MESSAGES } from '../../src/constants/connectionManagement.constants';
import ConnectionManagementController from '../../src/controllers/V1/connectionManagement.controller';
import ConnectionManagementService from '../../src/services/connectionManagement.service';
import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';

jest.mock('../../src/services/connectionManagement.service.ts');

describe('ConnectionManagementController', () => {
  let connectionManagementService: jest.Mocked<ConnectionManagementService>;
  let connectionManagementController: ConnectionManagementController;
  beforeEach(() => {
    connectionManagementService = new ConnectionManagementService() as jest.Mocked<ConnectionManagementService>;
    connectionManagementController = new ConnectionManagementController(connectionManagementService);
  });

  describe('createConnectionManagement', () => {
    it('should create a connectionManagement  and return success', async () => {
      const req = CREATE_CONNECTION_MANAGEMENT_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createConnectionManagement = { id: '1', ...req.body };
      (connectionManagementService.createConnectionManagement as jest.Mock).mockResolvedValue(
        createConnectionManagement,
      );

      await connectionManagementController.createConnectionManagement(req, res);

      expect(connectionManagementService.createConnectionManagement).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.CREATE_SUCCESS,
        data: createConnectionManagement,
        statusCode: 201,
      });
    });
  });

  describe('getConnectionManagement', () => {
    it('should return a list of connectionManagements ', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const connectionManagement = GET_CONNECTION_MANAGEMENT_RESPONSE;
      (connectionManagementService.getConnectionManagement as jest.Mock).mockResolvedValue(connectionManagement);

      await connectionManagementController.getConnectionManagement(req, res);

      expect(connectionManagementService.getConnectionManagement).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: connectionManagement,
        count: connectionManagement.length,
        statusCode: 200,
      });
    });
  });

  describe('getConnectionManagementById', () => {
    it('should return a connectionManagement  by ID', async () => {
      const req = GET_CONNECTION_MANAGEMENT_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const connectionManagement = GET_CONNECTION_MANAGEMENT_DETAILS_RESP;
      (connectionManagementService.getConnectionManagementById as jest.Mock).mockResolvedValue(connectionManagement);

      await connectionManagementController.getConnectionManagementById(req, res);

      expect(connectionManagementService.getConnectionManagementById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: connectionManagement,
      });
    });

    it('should return 404 if connectionManagement  not found', async () => {
      const req = GET_CONNECTION_MANAGEMENT_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (connectionManagementService.getConnectionManagementById as jest.Mock).mockResolvedValue(null);

      await connectionManagementController.getConnectionManagementById(req, res);

      expect(connectionManagementService.getConnectionManagementById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('updateConnectionManagement', () => {
    it('should update a connection management and return success', async () => {
      const req = UPDATE_CONNECTION_MANAGEMENT_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;
      const updatedConnectionManagement = { id: '1', ...req.body };
      (connectionManagementService.updateConnectionManagement as jest.Mock).mockResolvedValue(
        updatedConnectionManagement,
      );

      await connectionManagementController.updateConnectionManagement(req, res);

      expect(connectionManagementService.updateConnectionManagement).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        data: updatedConnectionManagement,
        statusCode: 201,
      });
    });

    it('should return 404 if connectionManagement  not found', async () => {
      const req = UPDATE_CONNECTION_MANAGEMENT_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (connectionManagementService.updateConnectionManagement as jest.Mock).mockResolvedValue(null);

      await connectionManagementController.updateConnectionManagement(req, res);

      expect(connectionManagementService.updateConnectionManagement).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('deleteConnectionManagement', () => {
    it('should delete a connectionManagement type  and return success', async () => {
      const req = DELETE_CONNECTION_MANAGEMENT_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (connectionManagementService.deleteConnectionManagement as jest.Mock).mockResolvedValue({ id: '1' });

      await connectionManagementController.deleteConnectionManagement(req, res);

      expect(connectionManagementService.deleteConnectionManagement).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        message: CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
        data: '1',
        error: undefined,
        page: undefined,
        totalRecords: undefined,
      });
    });

    it('should return 404 if connectionManagement  not found', async () => {
      const req = DELETE_CONNECTION_MANAGEMENT_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (connectionManagementService.deleteConnectionManagement as jest.Mock).mockResolvedValue(null);

      await connectionManagementController.deleteConnectionManagement(req, res);

      expect(connectionManagementService.deleteConnectionManagement).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        message: CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND,
      });
    });
  });
});
