import {
  CREATE_ROLE_REQ,
  DELETE_REQ_DATA,
  GET_DETAILS_REQ,
  GET_DETAILS_RESP,
  GET_ROLES_RESPONSE,
  UPDATE_REQ_DATA,
} from '../mock';
import { Request, Response } from 'express';

import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';
import { ROLE_RESPONSE_MESSAGES } from '../../src/constants';
import RoleController from '../../src/controllers/V1/role.controller';
import RoleService from '../../src/services/role.service';

jest.mock('../../src/services/role.service');

describe('RoleController', () => {
  let roleService: jest.Mocked<RoleService>;
  let roleController: RoleController;

  beforeEach(() => {
    roleService = new RoleService() as jest.Mocked<RoleService>;
    roleController = new RoleController(roleService);
  });

  describe('createRole', () => {
    it('should create a role and return success', async () => {
      const req = CREATE_ROLE_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createdRole = { id: '1', ...req.body };
      (roleService.createRole as jest.Mock).mockResolvedValue(createdRole);

      await roleController.createRole(req, res);

      expect(roleService.createRole).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.CREATED,
        data: createdRole,
        message: ROLE_RESPONSE_MESSAGES.CREATE_SUCCESS,
      });
    });
  });

  describe('getRoles', () => {
    it('should return a list of roles', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const roles = GET_ROLES_RESPONSE;
      (roleService.getRoles as jest.Mock).mockResolvedValue(roles);

      await roleController.getRoles(req, res);

      expect(roleService.getRoles).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: roles,
        count: roles.length,
      });
    });
  });

  describe('getRoleById', () => {
    it('should return a role by ID', async () => {
      const req = GET_DETAILS_REQ as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const role = GET_DETAILS_RESP;
      (roleService.getRoleById as jest.Mock).mockResolvedValue(role);

      await roleController.getRoleById(req, res);

      expect(roleService.getRoleById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: role,
      });
    });

    it('should return 404 if role not found', async () => {
      const req = GET_DETAILS_REQ as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (roleService.getRoleById as jest.Mock).mockResolvedValue(null);

      await roleController.getRoleById(req, res);

      expect(roleService.getRoleById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: ROLE_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });

  describe('updateRole', () => {
    it('should update a role and return success', async () => {
      const req = UPDATE_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const updatedRole = { id: '1', ...req.body };
      (roleService.updateRole as jest.Mock).mockResolvedValue(updatedRole);

      await roleController.updateRole(req, res);

      expect(roleService.updateRole).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.CREATED,
        data: updatedRole,
        message: ROLE_RESPONSE_MESSAGES.UPDATE_SUCCESS,
      });
    });

    it('should return 404 if role not found', async () => {
      const req = UPDATE_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (roleService.updateRole as jest.Mock).mockResolvedValue(null);

      await roleController.updateRole(req, res);

      expect(roleService.updateRole).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: ROLE_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });

  describe('deleteRole', () => {
    it('should delete a role and return success', async () => {
      const req = DELETE_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (roleService.deleteRole as jest.Mock).mockResolvedValue({ id: '1' });

      await roleController.deleteRole(req, res);

      expect(roleService.deleteRole).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: null,
        message: ROLE_RESPONSE_MESSAGES.DELETE_SUCCESS,
      });
    });

    it('should return 404 if role not found', async () => {
      const req = DELETE_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (roleService.deleteRole as jest.Mock).mockResolvedValue(null);

      await roleController.deleteRole(req, res);

      expect(roleService.deleteRole).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: ROLE_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });
});
