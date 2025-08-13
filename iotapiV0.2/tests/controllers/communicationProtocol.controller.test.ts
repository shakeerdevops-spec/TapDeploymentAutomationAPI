import {
  CREATE_COMMUNICATION_PROTOCOL_REQ,
  DELETE_COMMUNICATION_PROTOCOL_REQ_DATA,
  GET_COMMUNICATION_PROTOCOL_DETAILS_REQ,
  GET_COMMUNICATION_PROTOCOL_DETAILS_RESP,
  GET_COMMUNICATION_PROTOCOL_RESPONSE,
  UPDATE_COMMUNICATION_PROTOCOL_REQ_DATA,
} from '../mock/communicationProtocol.mock';
import { Request, Response } from 'express';

import { COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES } from '../../src/constants/communicationProtocol.constants';
import CommunicationProtocolController from '../../src/controllers/V1/communicationProtocol.controller';
import CommunicationProtocolService from '../../src/services/communicationProtocol.service';
import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';

jest.mock('../../src/services/communicationProtocol.service.ts');

describe('CommunicationProtocolController', () => {
  let communicationProtocolService: jest.Mocked<CommunicationProtocolService>;
  let communicationProtocolController: CommunicationProtocolController;
  beforeEach(() => {
    communicationProtocolService = new CommunicationProtocolService() as jest.Mocked<CommunicationProtocolService>;
    communicationProtocolController = new CommunicationProtocolController(communicationProtocolService);
  });
  describe('createCommunicationProtocol', () => {
    it('should create a communication protocol and return success', async () => {
      const req = CREATE_COMMUNICATION_PROTOCOL_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createdProtocol = { id: '1', ...req.body };
      (communicationProtocolService.createCommunicationProtocol as jest.Mock).mockResolvedValue(createdProtocol);

      await communicationProtocolController.createCommunicationProtocol(req, res);

      expect(communicationProtocolService.createCommunicationProtocol).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.CREATE_SUCCESS,
        data: createdProtocol,
        statusCode: 201,
      });
    });
  });

  describe('getCommunicationProtocol', () => {
    it('should return a list of communication protocols', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const protocols = GET_COMMUNICATION_PROTOCOL_RESPONSE;
      (communicationProtocolService.getCommunicationProtocol as jest.Mock).mockResolvedValue(protocols);

      await communicationProtocolController.getCommunicationProtocol(req, res);

      expect(communicationProtocolService.getCommunicationProtocol).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: protocols,
        count: protocols.length,
        statusCode: 200,
      });
    });
  });

  describe('getCommunicationProtocolById', () => {
    it('should return a communication protocol by ID', async () => {
      const req = GET_COMMUNICATION_PROTOCOL_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const protocol = GET_COMMUNICATION_PROTOCOL_DETAILS_RESP;
      (communicationProtocolService.getCommunicationProtocolById as jest.Mock).mockResolvedValue(protocol);

      await communicationProtocolController.getCommunicationProtocolById(req, res);

      expect(communicationProtocolService.getCommunicationProtocolById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: protocol,
      });
    });

    it('should return 404 if communication protocol not found', async () => {
      const req = GET_COMMUNICATION_PROTOCOL_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (communicationProtocolService.getCommunicationProtocolById as jest.Mock).mockResolvedValue(null);

      await communicationProtocolController.getCommunicationProtocolById(req, res);

      expect(communicationProtocolService.getCommunicationProtocolById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('updateCommunicationProtocol', () => {
    it('should update a communication protocol and return success', async () => {
      const req = UPDATE_COMMUNICATION_PROTOCOL_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;
      const updatedProtocol = { id: '1', ...req.body };
      (communicationProtocolService.updateCommunicationProtocol as jest.Mock).mockResolvedValue(updatedProtocol);

      await communicationProtocolController.updateCommunicationProtocol(req, res);

      expect(communicationProtocolService.updateCommunicationProtocol).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        data: updatedProtocol,
        statusCode: 201,
      });
    });

    it('should return 404 if communication protocol not found', async () => {
      const req = UPDATE_COMMUNICATION_PROTOCOL_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (communicationProtocolService.updateCommunicationProtocol as jest.Mock).mockResolvedValue(null);

      await communicationProtocolController.updateCommunicationProtocol(req, res);

      expect(communicationProtocolService.updateCommunicationProtocol).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('deleteCommunicationProtocol', () => {
    it('should delete a communication protocol and return success', async () => {
      const req = DELETE_COMMUNICATION_PROTOCOL_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (communicationProtocolService.deleteCommunicationProtocol as jest.Mock).mockResolvedValue({ id: '1' });

      await communicationProtocolController.deleteCommunicationProtocol(req, res);

      expect(communicationProtocolService.deleteCommunicationProtocol).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        message: COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
        data: '1',
        error: undefined,
        page: undefined,
        totalRecords: undefined,
      });
    });

    it('should return 404 if communication protocol not found', async () => {
      const req = DELETE_COMMUNICATION_PROTOCOL_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (communicationProtocolService.deleteCommunicationProtocol as jest.Mock).mockResolvedValue(null);

      await communicationProtocolController.deleteCommunicationProtocol(req, res);

      expect(communicationProtocolService.deleteCommunicationProtocol).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        message: COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.NOT_FOUND,
      });
    });
  });
});
