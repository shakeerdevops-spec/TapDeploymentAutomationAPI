import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { HttpStatusCodes } from '@src/constants';
import { ROLE_RESPONSE_MESSAGES } from '@src/constants';
import { RoleService } from '@src/services';

class RoleController extends BaseController {
  private roleService: RoleService;

  constructor(roleService: RoleService = new RoleService()) {
    super();
    this.roleService = roleService;
  }

  createRole = async (req: Request, res: Response): Promise<void> => {
    try {
      const role = await this.roleService.createRole(req.body);
      this.handleCreated(res, role, ROLE_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, ROLE_RESPONSE_MESSAGES.ERROR);
    }
  };

  getRoles = async (req: Request, res: Response): Promise<void> => {
    try {
      const roles = await this.roleService.getRoles(req);
      this.handleSuccess(res, roles);
    } catch (error) {
      this.handleError(res, 500, ROLE_RESPONSE_MESSAGES.ERROR);
    }
  };

  getRoleById = async (req: Request, res: Response): Promise<void> => {
    try {
      const role = await this.roleService.getRoleById(req.params?.roleId);
      if (role) {
        this.handleSuccess(res, role);
      } else {
        this.handleNotFound(res, ROLE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, ROLE_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateRole = async (req: Request, res: Response): Promise<void> => {
    try {
      const role = await this.roleService.updateRole(req.params?.roleId, req.body);
      if (role) {
        this.handleCreated(res, role, ROLE_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, ROLE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, ROLE_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteRole = async (req: Request, res: Response): Promise<void> => {
    try {
      const role = await this.roleService.deleteRole(req.params?.roleId);
      if (role) {
        this.handleSuccess(res, null, HttpStatusCodes.OK, ROLE_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleNotFound(res, ROLE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, ROLE_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default RoleController;
