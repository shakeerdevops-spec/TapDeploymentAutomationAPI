import { HttpStatusCodes, USER_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import Logger from '@src/common/logger/logger';
import { UserService } from '@src/services';

class UserController extends BaseController {
  private userService: UserService;

  constructor(userService: UserService = new UserService()) {
    super();
    this.userService = userService;
  }

  createUser = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('User - controller - createUser');
      const user = await this.userService.createUser(req);
      this.handleCreated(res, user, USER_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, USER_RESPONSE_MESSAGES.ERROR);
    }
  };

  getUsers = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('User - controller - getUsers');
      const users = await this.userService.getUsers(req);
      this.handleSuccess(res, users);
    } catch (error) {
      this.handleError(res, 500, USER_RESPONSE_MESSAGES.ERROR);
    }
  };

  getUnassignedUsers = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('User - controller - getUnassignedUsers');
      const users = await this.userService.getUnassignedUsers(req);
      this.handleSuccess(res, users);
    } catch (error) {
      this.handleError(res, 500, USER_RESPONSE_MESSAGES.ERROR);
    }
  };

  getUserById = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('User - controller - getUserById');
      const user = await this.userService.getUserById(req.params.userId);
      if (user) {
        this.handleSuccess(res, user);
      } else {
        this.handleNotFound(res, USER_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, USER_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateUser = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('User - controller - updateUser');
      const user = await this.userService.updateUser(req);
      if (user) {
        res.status(HttpStatusCodes.CREATED).json({
          statusCode: HttpStatusCodes.CREATED,
          data: user,
          message: USER_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        });
      } else {
        this.handleNotFound(res, USER_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, USER_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteUser = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('User - controller - deleteUser');
      const user = await this.userService.deleteUser(req);
      if (user) {
        this.handleSuccess(res, req.params.userId, HttpStatusCodes.OK, USER_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleNotFound(res, USER_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, USER_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default UserController;
