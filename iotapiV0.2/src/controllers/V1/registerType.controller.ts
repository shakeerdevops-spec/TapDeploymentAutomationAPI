import { HttpStatusCodes, TAG_TYPE_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import Logger from '@src/common/logger/logger';
import { RegisterTypeService } from '@src/services';

class RegisterTypeController extends BaseController {
  private registerTypeService: RegisterTypeService;
  constructor(registerTypeService: RegisterTypeService = new RegisterTypeService()) {
    super();
    this.registerTypeService = registerTypeService;
  }

  createRegisterType = async (req: Request, res: Response): Promise<void> => {
    Logger.info('RegisterType - controller - createRegisterType');
    try {
      const tag = await this.registerTypeService.createRegisterType(req);
      this.handleCreated(res, tag, TAG_TYPE_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      console.log('🚀 ~ RegisterTypeController ~ createRegisterType= ~ error:', error);
      this.handleError(res, 500, TAG_TYPE_RESPONSE_MESSAGES.ERROR);
    }
  };

  getRegisterTypes = async (_req: Request, res: Response): Promise<void> => {
    Logger.info('RegisterType - controller - getRegisterTypes');
    try {
      const tag = await this.registerTypeService.getRegisterTypes();
      this.handleSuccess(res, tag);
    } catch (error) {
      this.handleError(res, 500, TAG_TYPE_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateRegisterType = async (req: Request, res: Response): Promise<void> => {
    Logger.info('RegisterType - controller - updateRegisterType');
    try {
      const tag = await this.registerTypeService.updateRegisterType(req);
      if (tag) {
        this.handleCreated(res, tag, TAG_TYPE_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, TAG_TYPE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, TAG_TYPE_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteRegisterType = async (req: Request, res: Response): Promise<void> => {
    Logger.info('RegisterType - controller - deleteRegisterType');
    try {
      const tag = await this.registerTypeService.deleteRegisterType(req);
      if (tag) {
        this.handleSuccess(res, req.params.id, HttpStatusCodes.OK, TAG_TYPE_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        res.status(HttpStatusCodes.NOT_FOUND).json({ message: TAG_TYPE_RESPONSE_MESSAGES.NOT_FOUND });
      }
    } catch (error) {
      this.handleError(res, 500, TAG_TYPE_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default RegisterTypeController;
