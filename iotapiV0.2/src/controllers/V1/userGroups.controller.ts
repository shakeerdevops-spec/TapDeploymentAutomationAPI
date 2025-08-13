import { HttpStatusCodes, USER_GROUPS_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import Logger from '@src/common/logger/logger';
import { UserGroupsService } from '@src/services';

class UserGroupController extends BaseController {
  private userGroupsService: UserGroupsService;
  constructor(userGroupsService: UserGroupsService = new UserGroupsService()) {
    super();
    this.userGroupsService = userGroupsService;
  }
  createGroup = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('UserGroup - controller - createGroup');
      const group = await this.userGroupsService.createGroup(req.body);

      this.handleCreated(res, group, USER_GROUPS_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, USER_GROUPS_RESPONSE_MESSAGES.ERROR);
    }
  };

  public getGroupsWithMembers = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('UserGroup - controller - getGroupsWithMembers');
      const groups = await this.userGroupsService.getGroupsWithMembers(req);
      res.status(200).json({
        data: groups,
      });
    } catch (error) {
      res.status(500).json({ message: USER_GROUPS_RESPONSE_MESSAGES.ERROR });
    }
  };
  getGroupByIdWithUserDetails = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('UserGroup - controller - getGroupByIdWithUserDetails');
      const group = await this.userGroupsService.getGroupById(req.params.id);
      if (group) {
        this.handleSuccess(res, group);
      } else {
        this.handleError(res, 404, USER_GROUPS_RESPONSE_MESSAGES.ERROR);
      }
    } catch (error) {
      this.handleError(res, 500, USER_GROUPS_RESPONSE_MESSAGES.ERROR);
    }
  };
  updateGroup = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('UserGroup - controller - updateGroup');
      const updatedGroup = await this.userGroupsService.updateGroup(req.params.id, req.body);
      if (updatedGroup) {
        res.status(HttpStatusCodes.CREATED).json({
          statusCode: HttpStatusCodes.CREATED,
          data: updatedGroup,
          message: USER_GROUPS_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        });
      } else {
        this.handleError(res, HttpStatusCodes.NOT_FOUND, USER_GROUPS_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, USER_GROUPS_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteGroup = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('UserGroup - controller - deleteGroup');
      const isDeleted = await this.userGroupsService.deleteGroup(req.params.id);
      if (isDeleted) {
        this.handleSuccess(res, req.params.id, HttpStatusCodes.OK, USER_GROUPS_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleError(res, HttpStatusCodes.NOT_FOUND, USER_GROUPS_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, USER_GROUPS_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default UserGroupController;
