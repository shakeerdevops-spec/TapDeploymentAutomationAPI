import {
  CREATE_GATEWAY_REQ,
  DELETE_GATEWAY_REQ_DATA,
  GATEWAY_ID,
  GET_GATEWAYS_RESPONSE,
  GET_GATEWAY_DETAILS_REQ,
  GET_GATEWAY_DETAILS_RESP,
  UPDATE_GATEWAY_REQ_DATA,
} from '../mock';
import { Request, Response } from 'express';

import { GATEWAY_RESPONSE_MESSAGES } from '../../src/constants';
import GatewayController from '../../src/controllers/V1/gateway.controller';
import GatewayService from '../../src/services/gateway.service';
import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';

jest.mock('../../src/services/gateway.service');

describe('GatewayController', () => {
  let gatewayService: jest.Mocked<GatewayService>;
  let gatewayController: GatewayController;

  beforeEach(() => {
    gatewayService = new GatewayService() as jest.Mocked<GatewayService>;
    gatewayController = new GatewayController(gatewayService);
  });

  describe('createGateway', () => {
    it('should create a gateway and return success', async () => {
      const req = CREATE_GATEWAY_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createdGateway = { id: '1', ...req.body };
      (gatewayService.createGateway as jest.Mock).mockResolvedValue(createdGateway);

      await gatewayController.createGateway(req, res);

      expect(gatewayService.createGateway).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.CREATED,
        data: createdGateway,
        message: GATEWAY_RESPONSE_MESSAGES.CREATE_SUCCESS,
      });
    });
  });

  describe('getGateways', () => {
    it('should return a list of gateways', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const gateways = GET_GATEWAYS_RESPONSE;
      (gatewayService.getClientGateways as jest.Mock).mockResolvedValue(gateways);

      await gatewayController.getClientGateways(req, res);

      expect(gatewayService.getClientGateways).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: gateways,
        count: gateways.length,
      });
    });
  });

  describe('getGatewayById', () => {
    it('should return a gateway by ID', async () => {
      const req = GET_GATEWAY_DETAILS_REQ as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const gateway = GET_GATEWAY_DETAILS_RESP;
      (gatewayService.getGatewayById as jest.Mock).mockResolvedValue(gateway);

      await gatewayController.getGatewayById(req, res);

      expect(gatewayService.getGatewayById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: gateway,
      });
    });

    it('should return 404 if gateway not found', async () => {
      const req = GET_GATEWAY_DETAILS_REQ as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (gatewayService.getGatewayById as jest.Mock).mockResolvedValue(null);

      await gatewayController.getGatewayById(req, res);

      expect(gatewayService.getGatewayById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: GATEWAY_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });

  describe('updateGateway', () => {
    it('should update a gateway and return success', async () => {
      const req = UPDATE_GATEWAY_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const updatedGateway = { id: '1', ...req.body };
      (gatewayService.updateGateway as jest.Mock).mockResolvedValue(updatedGateway);

      await gatewayController.updateGateway(req, res);

      expect(gatewayService.updateGateway).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.CREATED,
        data: updatedGateway,
        message: GATEWAY_RESPONSE_MESSAGES.UPDATE_SUCCESS,
      });
    });

    it('should return 404 if gateway not found', async () => {
      const req = UPDATE_GATEWAY_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (gatewayService.updateGateway as jest.Mock).mockResolvedValue(null);

      await gatewayController.updateGateway(req, res);

      expect(gatewayService.updateGateway).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: GATEWAY_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });

  describe('deleteGateway', () => {
    it('should delete a gateway and return success', async () => {
      const req = DELETE_GATEWAY_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (gatewayService.deleteGateway as jest.Mock).mockResolvedValue({ id: '1' });

      await gatewayController.deleteGateway(req, res);

      expect(gatewayService.deleteGateway).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: GATEWAY_ID,
        message: GATEWAY_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
      });
    });

    it('should return 404 if gateway not found', async () => {
      const req = DELETE_GATEWAY_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (gatewayService.deleteGateway as jest.Mock).mockResolvedValue(null);

      await gatewayController.deleteGateway(req, res);

      expect(gatewayService.deleteGateway).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: GATEWAY_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });
});
