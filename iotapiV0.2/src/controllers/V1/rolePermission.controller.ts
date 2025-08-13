import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import Logger from '@src/common/logger/logger';
import { ROLE_PERMISSION_RESPONSE_MESSAGES } from '@src/constants';
import { RolePermissionService } from '@src/services';

class RolePermissionController extends BaseController {
  private rolePermissionService: RolePermissionService;

  constructor(rolePermissionService: RolePermissionService = new RolePermissionService()) {
    super();
    this.rolePermissionService = rolePermissionService;
  }

  getPermissionsForRole = async (req: Request, res: Response): Promise<void> => {
    Logger.info('RolePermission - controller - getRolePermissions');
    try {
      const rolePermissions = await this.rolePermissionService.getRolePermissionsForRole(req.params.id);
      this.handleSuccess(res, rolePermissions);
    } catch (error) {
      this.handleError(res, 500, ROLE_PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };

  getRolePermissionById = async (req: Request, res: Response): Promise<void> => {
    Logger.info('RolePermission - controller - getRolePermissionById');
    try {
      const rolePermission = await this.rolePermissionService.getRolePermissionById(req.params?.id);
      if (rolePermission) {
        this.handleSuccess(res, rolePermission);
      } else {
        this.handleNotFound(res, ROLE_PERMISSION_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, ROLE_PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateRolePermission = async (req: Request, res: Response): Promise<void> => {
    Logger.info('RolePermission - controller - updateRolePermission');
    try {
      const rolePermission = await this.rolePermissionService.updateRolePermission(req.body);
      if (rolePermission) {
        this.handleCreated(res, rolePermission, ROLE_PERMISSION_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, ROLE_PERMISSION_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, ROLE_PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };
}
export default RolePermissionController;
