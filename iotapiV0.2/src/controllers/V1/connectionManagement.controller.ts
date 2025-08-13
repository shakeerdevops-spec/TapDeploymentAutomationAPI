import { CONNECTION_MANAGEMENT_RESPONSE_MESSAGES, HttpStatusCodes } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { ConnectionManagementService } from '@src/services';
import Logger from '@src/common/logger/logger';

class ConnectionManagementController extends BaseController {
  private connectionManagementService: ConnectionManagementService;
  constructor(connectionManagementService: ConnectionManagementService = new ConnectionManagementService()) {
    super();
    this.connectionManagementService = connectionManagementService;
  }
  createConnectionManagement = async (req: Request, res: Response): Promise<void> => {
    Logger.info('ConnectionManagement - controller - create');
    try {
      const connectionManagement = await this.connectionManagementService.createConnectionManagement(req);

      this.handleCreated(res, connectionManagement, CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  testConnection = async (req: Request, res: Response): Promise<void> => {
    Logger.info('ConnectionManagement - controller - testConnection');
    try {
      const resp = await this.connectionManagementService.testConnection(req);
      if (resp?.status) {
        this.handleSuccess(res, null, 200, resp.message);
      } else {
        this.handleError(res, 400, resp?.message || CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
      }
    } catch (error) {
      this.handleError(res, 500, CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  getConnectionManagement = async (_req: Request, res: Response): Promise<void> => {
    Logger.info('ConnectionManagement - controller - getConnectionManagement');
    try {
      const connectionManagement = await this.connectionManagementService.getConnectionManagement(_req.query);
      this.handleSuccess(res, connectionManagement);
    } catch (error) {
      this.handleError(res, 500, CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  getConnectionManagementById = async (req: Request, res: Response): Promise<void> => {
    Logger.info('ConnectionManagement - controller - getConnectionManagementById');
    try {
      const connectionManagement = await this.connectionManagementService.getConnectionManagementById(req.params.id);
      if (connectionManagement) {
        this.handleSuccess(res, connectionManagement);
      } else {
        this.handleNotFound(res, CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateConnectionManagement = async (req: Request, res: Response): Promise<void> => {
    Logger.info('ConnectionManagement - controller - updateConnectionManagement');
    try {
      const connectionManagement = await this.connectionManagementService.updateConnectionManagement(req);
      if (connectionManagement) {
        this.handleCreated(res, connectionManagement, CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteConnectionManagement = async (req: Request, res: Response): Promise<void> => {
    Logger.info('ConnectionManagement - controller - deleteConnectionManagement');
    try {
      const connectionManagement = await this.connectionManagementService.deleteConnectionManagement(req);
      if (connectionManagement) {
        this.handleSuccess(
          res,
          req.params.id,
          HttpStatusCodes.OK,
          CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.DELETE_SUCCESS,
        );
      } else {
        res.status(HttpStatusCodes.NOT_FOUND).json({ message: CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.NOT_FOUND });
      }
    } catch (error) {
      this.handleError(res, 500, CONNECTION_MANAGEMENT_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default ConnectionManagementController;
