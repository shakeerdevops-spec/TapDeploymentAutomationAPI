import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { HttpStatusCodes } from '@src/constants';
import Logger from '@src/common/logger/logger';
import { MODULE_RESPONSE_MESSAGES } from '@src/constants';
import { ModuleService } from '@src/services';

class ModuleController extends BaseController {
  private moduleService: ModuleService;

  constructor(moduleService: ModuleService = new ModuleService()) {
    super();
    this.moduleService = moduleService;
  }

  createModule = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Module - controller - createModule');
    try {
      const module = await this.moduleService.createModule(req.body);
      this.handleCreated(res, module, MODULE_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, MODULE_RESPONSE_MESSAGES.ERROR);
    }
  };

  getModules = async (_req: Request, res: Response): Promise<void> => {
    Logger.info('Module - controller - getModules');
    try {
      const modules = await this.moduleService.getModules();
      this.handleSuccess(res, modules);
    } catch (error) {
      this.handleError(res, 500, MODULE_RESPONSE_MESSAGES.ERROR);
    }
  };

  getRoleModulePermissions = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Module - controller - getRoleModulePermissions');
    try {
      const modules = await this.moduleService.getRoleModulePermissions(req.params.id);
      this.handleSuccess(res, modules);
    } catch (error) {
      this.handleError(res, 500, MODULE_RESPONSE_MESSAGES.ERROR);
    }
  };

  getModuleById = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Module - controller - getModuleById');
    try {
      const module = await this.moduleService.getModuleById(req.params?.moduleId);
      if (module) {
        this.handleSuccess(res, module);
      } else {
        this.handleNotFound(res, MODULE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, MODULE_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateModule = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Module - controller - updateModule');
    try {
      const module = await this.moduleService.updateModule(req.params?.moduleId, req.body);
      if (module) {
        this.handleCreated(res, module, MODULE_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, MODULE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, MODULE_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteModule = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Module - controller - deleteModule');
    try {
      const module = await this.moduleService.deleteModule(req.params?.moduleId);
      if (module) {
        this.handleSuccess(res, null, HttpStatusCodes.OK, MODULE_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleNotFound(res, MODULE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, MODULE_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default ModuleController;
