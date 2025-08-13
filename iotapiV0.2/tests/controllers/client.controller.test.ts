import {
  CLIENT_ID,
  CREATE_CLIENT_REQ,
  DELETE_CLIENT_REQ_DATA,
  GET_CLIENTS_RESPONSE,
  GET_CLIENT_DETAILS_REQ,
  GET_CLIENT_DETAILS_RESP,
  UPDATE_CLIENT_REQ_DATA,
} from '../mock/client.mock';
import { CLIENT_RESPONSE_MESSAGES, HttpStatusCodes } from '../../src/constants';
import { Request, Response } from 'express';

import ClientController from '../../src/controllers/V1/client.controller';
import ClientService from '../../src/services/client.service';

jest.mock('../../src/services/client.service');

describe('ClientController', () => {
  let clientService: jest.Mocked<ClientService>;
  let clientController: ClientController;

  beforeEach(() => {
    clientService = new ClientService() as jest.Mocked<ClientService>;
    clientController = new ClientController(clientService);
  });

  describe('createClient', () => {
    it('should create a client and return success', async () => {
      const req = CREATE_CLIENT_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createdClient = { id: '1', ...req.body };
      (clientService.createClient as jest.Mock).mockResolvedValue(createdClient);

      await clientController.createClient(req, res);

      expect(clientService.createClient).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.CREATED,
        data: createdClient,
        message: CLIENT_RESPONSE_MESSAGES.CREATE_SUCCESS,
      });
    });
  });

  describe('getClients', () => {
    it('should return a list of clients', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const clients = GET_CLIENTS_RESPONSE;
      (clientService.getClients as jest.Mock).mockResolvedValue(clients);

      await clientController.getClients(req, res);

      expect(clientService.getClients).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: clients,
        count: clients.length,
      });
    });
  });

  describe('getClientById', () => {
    it('should return a client by ID', async () => {
      const req = GET_CLIENT_DETAILS_REQ as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const client = GET_CLIENT_DETAILS_RESP;
      (clientService.getClientById as jest.Mock).mockResolvedValue(client);

      await clientController.getClientById(req, res);

      expect(clientService.getClientById).toHaveBeenCalledWith(CLIENT_ID);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: client,
      });
    });

    it('should return 404 if client not found', async () => {
      const req = GET_CLIENT_DETAILS_REQ as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (clientService.getClientById as jest.Mock).mockResolvedValue(null);

      await clientController.getClientById(req, res);

      expect(clientService.getClientById).toHaveBeenCalledWith(CLIENT_ID);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: CLIENT_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });

  describe('updateClient', () => {
    it('should update a client and return success', async () => {
      const req = UPDATE_CLIENT_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const updatedClient = { id: CLIENT_ID, ...req.body };
      (clientService.updateClient as jest.Mock).mockResolvedValue(updatedClient);

      await clientController.updateClient(req, res);

      expect(clientService.updateClient).toHaveBeenCalledWith(CLIENT_ID, req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.CREATED,
        data: updatedClient,
        message: CLIENT_RESPONSE_MESSAGES.UPDATE_SUCCESS,
      });
    });

    it('should return 404 if client not found', async () => {
      const req = UPDATE_CLIENT_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (clientService.updateClient as jest.Mock).mockResolvedValue(null);

      await clientController.updateClient(req, res);

      expect(clientService.updateClient).toHaveBeenCalledWith(CLIENT_ID, req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: CLIENT_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });

  describe('deleteClient', () => {
    it('should delete a client and return success', async () => {
      const req = DELETE_CLIENT_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (clientService.deleteClient as jest.Mock).mockResolvedValue({ id: CLIENT_ID });

      await clientController.deleteClient(req, res);

      expect(clientService.deleteClient).toHaveBeenCalledWith(CLIENT_ID);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: CLIENT_ID,
        message: CLIENT_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
      });
    });

    it('should return 404 if client not found', async () => {
      const req = DELETE_CLIENT_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (clientService.deleteClient as jest.Mock).mockResolvedValue(null);

      await clientController.deleteClient(req, res);

      expect(clientService.deleteClient).toHaveBeenCalledWith(CLIENT_ID);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: CLIENT_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });
});
