import { COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES, HttpStatusCodes } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { CommunicationProtocolService } from '@src/services';
import Logger from '@src/common/logger/logger';

class CommunicationProtocolController extends BaseController {
  private communicationProtocolService: CommunicationProtocolService;

  constructor(communicationProtocolService: CommunicationProtocolService = new CommunicationProtocolService()) {
    super();
    this.communicationProtocolService = communicationProtocolService;
  }

  createCommunicationProtocol = async (req: Request, res: Response): Promise<void> => {
    Logger.info('CommunicationProtocol - controller - createCommunicationProtocol');
    try {
      const communicationProtocol = await this.communicationProtocolService.createCommunicationProtocol(req.body);
      this.handleCreated(res, communicationProtocol, COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.ERROR);
    }
  };

  getCommunicationProtocol = async (_req: Request, res: Response): Promise<void> => {
    Logger.info('CommunicationProtocol - controller - getCommunicationProtocol');
    try {
      const communicationProtocols = await this.communicationProtocolService.getCommunicationProtocol();
      this.handleSuccess(res, communicationProtocols);
    } catch (error) {
      this.handleError(res, 500, COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.ERROR);
    }
  };

  getCommunicationProtocolById = async (req: Request, res: Response): Promise<void> => {
    Logger.info('CommunicationProtocol - controller - getCommunicationProtocolById');
    try {
      const communicationProtocol = await this.communicationProtocolService.getCommunicationProtocolById(req.params.id);
      if (communicationProtocol) {
        this.handleSuccess(res, communicationProtocol);
      } else {
        this.handleNotFound(res, COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateCommunicationProtocol = async (req: Request, res: Response): Promise<void> => {
    Logger.info('CommunicationProtocol - controller - updateCommunicationProtocol');
    try {
      const communicationProtocol = await this.communicationProtocolService.updateCommunicationProtocol(
        req.params.id,
        req.body,
      );
      if (communicationProtocol) {
        this.handleCreated(res, communicationProtocol, COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteCommunicationProtocol = async (req: Request, res: Response): Promise<void> => {
    Logger.info('CommunicationProtocol - controller - deleteCommunicationProtocol');
    try {
      const communicationProtocol = await this.communicationProtocolService.deleteCommunicationProtocol(req.params.id);
      if (communicationProtocol) {
        this.handleSuccess(
          res,
          req.params.id,
          HttpStatusCodes.OK,
          COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.DELETE_SUCCESS,
        );
      } else {
        res.status(HttpStatusCodes.NOT_FOUND).json({ message: COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.NOT_FOUND });
      }
    } catch (error) {
      this.handleError(res, 500, COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default CommunicationProtocolController;
