import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { HttpStatusCodes } from '@src/constants';
import { PERMISSION_RESPONSE_MESSAGES } from '@src/constants';
import { PermissionService } from '@src/services';

class PermissionController extends BaseController {
  private permissionService: PermissionService;

  constructor(permissionService: PermissionService = new PermissionService()) {
    super();
    this.permissionService = permissionService;
  }

  createPermission = async (req: Request, res: Response): Promise<void> => {
    try {
      const permission = await this.permissionService.createPermission(req.body);
      this.handleCreated(res, permission, PERMISSION_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };

  getPermissions = async (_req: Request, res: Response): Promise<void> => {
    try {
      const permissions = await this.permissionService.getPermissions();
      this.handleSuccess(res, permissions);
    } catch (error) {
      this.handleError(res, 500, PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };

  getPermissionById = async (req: Request, res: Response): Promise<void> => {
    try {
      const permission = await this.permissionService.getPermissionById(req.params?.permissionId);
      if (permission) {
        this.handleSuccess(res, permission);
      } else {
        this.handleNotFound(res, PERMISSION_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };

  updatePermission = async (req: Request, res: Response): Promise<void> => {
    try {
      const permission = await this.permissionService.updatePermission(req.params?.permissionId, req.body);
      if (permission) {
        this.handleCreated(res, permission, PERMISSION_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, PERMISSION_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };

  deletePermission = async (req: Request, res: Response): Promise<void> => {
    try {
      const permission = await this.permissionService.deletePermission(req.params?.permissionId);
      if (permission) {
        this.handleSuccess(res, null, HttpStatusCodes.OK, PERMISSION_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleNotFound(res, PERMISSION_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, PERMISSION_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default PermissionController;
