import { GATEWAY_RESPONSE_MESSAGES, HttpStatusCodes } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { GatewayService } from '@src/services';
import Logger from '@src/common/logger/logger';

class GatewayController extends BaseController {
  private gatewayService: GatewayService;

  constructor(gatewayService: GatewayService = new GatewayService()) {
    super();
    this.gatewayService = gatewayService;
  }

  createGateway = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Gateway - controller - createGateway');
    try {
      const gateway = await this.gatewayService.createGateway(req.body);
      this.handleCreated(res, gateway, GATEWAY_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, GATEWAY_RESPONSE_MESSAGES.ERROR);
    }
  };

  configureGateway = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Gateway - controller - configureGateway');
    try {
      const resp = await this.gatewayService.configureGateWay(req.body);
      if (resp) {
        this.handleSuccess(res, null, HttpStatusCodes.OK, GATEWAY_RESPONSE_MESSAGES.CONFIGURE_SUCCESS);
      } else {
        this.handleError(res, HttpStatusCodes.SERVICE_UNAVAILABLE, GATEWAY_RESPONSE_MESSAGES.CONFIGURE_FAILED);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, GATEWAY_RESPONSE_MESSAGES.ERROR);
    }
  };

  getClientGateways = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Gateway - controller - getClientGateways');
    try {
      const gateways = await this.gatewayService.getClientGateways(req);
      this.handleSuccess(res, gateways);
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, GATEWAY_RESPONSE_MESSAGES.ERROR);
    }
  };

  getGatewayById = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Gateway - controller - getGatewayById');
    try {
      const gateway = await this.gatewayService.getGatewayById(req.params.gatewayId);
      if (gateway) {
        this.handleSuccess(res, gateway);
      } else {
        this.handleNotFound(res, GATEWAY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, GATEWAY_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateGateway = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Gateway - controller - updateGateway');
    try {
      const gateway = await this.gatewayService.updateGateway(req.params.gatewayId, req.body);
      if (gateway) {
        this.handleCreated(res, gateway, GATEWAY_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, GATEWAY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, GATEWAY_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteGateway = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Gateway - controller - deleteGateway');
    try {
      const gateway = await this.gatewayService.deleteGateway(req.params.gatewayId);
      if (gateway) {
        this.handleSuccess(res, req.params.gatewayId, HttpStatusCodes.OK, GATEWAY_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleNotFound(res, GATEWAY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, GATEWAY_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default GatewayController;
