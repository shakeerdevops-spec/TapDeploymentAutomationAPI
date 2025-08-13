import { CLIENT_RESPONSE_MESSAGES, HttpStatusCodes } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { ClientService } from '@src/services';

class ClientController extends BaseController {
  private clientService: ClientService;

  constructor(clientService: ClientService = new ClientService()) {
    super();
    this.clientService = clientService;
  }

  createClient = async (req: Request, res: Response): Promise<void> => {
    try {
      const client = await this.clientService.createClient(req);
      this.handleCreated(res, client, CLIENT_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, CLIENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  getClients = async (_req: Request, res: Response): Promise<void> => {
    try {
      const clients = await this.clientService.getClients();
      this.handleSuccess(res, clients);
    } catch (error) {
      this.handleError(res, 500, CLIENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  getClientById = async (req: Request, res: Response): Promise<void> => {
    try {
      const client = await this.clientService.getClientById(req.params?.clientId);
      if (client) {
        this.handleSuccess(res, client);
      } else {
        this.handleNotFound(res, CLIENT_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, CLIENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateClient = async (req: Request, res: Response): Promise<void> => {
    try {
      const client = await this.clientService.updateClient(req.params?.clientId, req.body);
      if (client) {
        this.handleCreated(res, client, CLIENT_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, CLIENT_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, CLIENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteClient = async (req: Request, res: Response): Promise<void> => {
    try {
      const client = await this.clientService.deleteClient(req.params?.clientId);
      if (client) {
        this.handleSuccess(res, req.params?.clientId, HttpStatusCodes.OK, CLIENT_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleNotFound(res, CLIENT_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, CLIENT_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default ClientController;
