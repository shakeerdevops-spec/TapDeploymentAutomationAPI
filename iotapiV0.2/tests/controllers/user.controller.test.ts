import {
  CREATE_USER_REQ,
  DELETE_USER_REQ_DATA,
  GET_USERS_RESPONSE,
  GET_USER_DETAILS_REQ,
  GET_USER_DETAILS_RESP,
  UPDATE_USER_REQ_DATA,
  USER_ID,
} from '../mock/user.mock';
import { Request, Response } from 'express';

import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';
import { USER_RESPONSE_MESSAGES } from '../../src/constants';
import UserController from '../../src/controllers/V1/user.controller';
import UserService from '../../src/services/user.service';

jest.mock('../../src/services/user.service');

describe('UserController', () => {
  let userService: jest.Mocked<UserService>;
  let userController: UserController;

  beforeEach(() => {
    userService = new UserService() as jest.Mocked<UserService>;
    userController = new UserController(userService);
  });

  describe('createUser', () => {
    it('should create a user and return success', async () => {
      const req = CREATE_USER_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createdUser = { id: '1', ...req.body };
      (userService.createUser as jest.Mock).mockResolvedValue(createdUser);

      await userController.createUser(req, res);

      expect(userService.createUser).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.CREATED,
        data: createdUser,
        message: USER_RESPONSE_MESSAGES.CREATE_SUCCESS,
      });
    });
  });

  describe('getUsers', () => {
    it('should return a list of users', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const users = GET_USERS_RESPONSE;
      (userService.getUsers as jest.Mock).mockResolvedValue(users);

      await userController.getUsers(req, res);

      expect(userService.getUsers).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: users,
        count: users.length,
      });
    });
  });

  describe('getUserById', () => {
    it('should return a user by ID', async () => {
      const req = GET_USER_DETAILS_REQ as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const user = GET_USER_DETAILS_RESP;
      (userService.getUserById as jest.Mock).mockResolvedValue(user);

      await userController.getUserById(req, res);

      expect(userService.getUserById).toHaveBeenCalledWith(USER_ID);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: user,
      });
    });

    it('should return 404 if user not found', async () => {
      const req = GET_USER_DETAILS_REQ as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (userService.getUserById as jest.Mock).mockResolvedValue(null);

      await userController.getUserById(req, res);

      expect(userService.getUserById).toHaveBeenCalledWith(USER_ID);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: USER_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });

  describe('updateUser', () => {
    it('should update a user and return success', async () => {
      const req = UPDATE_USER_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const updatedUser = { id: USER_ID, ...req.body };
      (userService.updateUser as jest.Mock).mockResolvedValue(updatedUser);

      await userController.updateUser(req, res);

      expect(userService.updateUser).toHaveBeenCalledWith(USER_ID, req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.CREATED,
        data: updatedUser,
        message: USER_RESPONSE_MESSAGES.UPDATE_SUCCESS,
      });
    });

    it('should return 404 if user not found', async () => {
      const req = UPDATE_USER_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (userService.updateUser as jest.Mock).mockResolvedValue(null);

      await userController.updateUser(req, res);

      expect(userService.updateUser).toHaveBeenCalledWith(USER_ID, req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: USER_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });

  describe('deleteUser', () => {
    it('should delete a user and return success', async () => {
      const req = DELETE_USER_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (userService.deleteUser as jest.Mock).mockResolvedValue({ id: USER_ID });

      await userController.deleteUser(req, res);

      expect(userService.deleteUser).toHaveBeenCalledWith(USER_ID);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: USER_ID,
        message: USER_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
      });
    });

    it('should return 404 if user not found', async () => {
      const req = DELETE_USER_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (userService.deleteUser as jest.Mock).mockResolvedValue(null);

      await userController.deleteUser(req, res);

      expect(userService.deleteUser).toHaveBeenCalledWith(USER_ID);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: USER_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });
});
