import {
  CREATE_MACHINE_REQ,
  DELETE_MACHINE_REQ_DATA,
  GET_MACHINE_DETAILS_REQ,
  GET_MACHINE_DETAILS_RESP,
  GET_MACHINE_RESPONSE,
  UPDATE_MACHINE_REQ_DATA,
} from '../mock/machine.mock';
import { Request, Response } from 'express';

import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';
import { MACHINE_RESPONSE_MESSAGES } from '../../src/constants/machine.constants';
import MachineController from '../../src/controllers/V1/machine.controller';
import MachineService from '../../src/services/machine.service';

jest.mock('../../src/services/machine.service.ts');

describe('MachineController', () => {
  let machineService: jest.Mocked<MachineService>;
  let machineController: MachineController;
  beforeEach(() => {
    machineService = new MachineService() as jest.Mocked<MachineService>;
    machineController = new MachineController(machineService);
  });
  describe('createMachine', () => {
    it('should create a Machine  and return success', async () => {
      const req = CREATE_MACHINE_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const machine = { id: '1', ...req.body };
      (machineService.createMachine as jest.Mock).mockResolvedValue(machine);

      await machineController.createMachine(req, res);

      expect(machineService.createMachine).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: MACHINE_RESPONSE_MESSAGES.CREATE_SUCCESS,
        data: machine,
        statusCode: 201,
      });
    });
  });

  describe('getMachine ', () => {
    it('should return a list of Machines ', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const machine = GET_MACHINE_RESPONSE;
      (machineService.getMachine as jest.Mock).mockResolvedValue(machine);

      await machineController.getMachine(req, res);

      expect(machineService.getMachine).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: machine,
        count: machine.length,
        statusCode: 200,
      });
    });
  });

  describe('getMachineById', () => {
    it('should return a machine by ID', async () => {
      const req = GET_MACHINE_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const machine = GET_MACHINE_DETAILS_RESP;
      (machineService.getMachineById as jest.Mock).mockResolvedValue(machine);

      await machineController.getMachineById(req, res);

      expect(machineService.getMachineById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: machine,
      });
    });

    it('should return 404 if machine not found', async () => {
      const req = GET_MACHINE_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (machineService.getMachineById as jest.Mock).mockResolvedValue(null);

      await machineController.getMachineById(req, res);

      expect(machineService.getMachineById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: MACHINE_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('updateMachine', () => {
    it('should update a machine  and return success', async () => {
      const req = UPDATE_MACHINE_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;
      const machine = { id: '1', ...req.body };
      (machineService.updateMachine as jest.Mock).mockResolvedValue(machine);

      await machineController.updateMachine(req, res);

      expect(machineService.updateMachine).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: MACHINE_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        data: machine,
        statusCode: 201,
      });
    });

    it('should return 404 if machine not found', async () => {
      const req = UPDATE_MACHINE_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (machineService.updateMachine as jest.Mock).mockResolvedValue(null);

      await machineController.updateMachine(req, res);

      expect(machineService.updateMachine).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: MACHINE_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('deleteMachine', () => {
    it('should delete a machine and return success', async () => {
      const req = DELETE_MACHINE_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (machineService.deleteMachine as jest.Mock).mockResolvedValue({ id: '1' });

      await machineController.deleteMachine(req, res);

      expect(machineService.deleteMachine).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        message: MACHINE_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
        data: '1',
        error: undefined,
        page: undefined,
        totalRecords: undefined,
      });
    });

    it('should return 404 if machine not found', async () => {
      const req = DELETE_MACHINE_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (machineService.deleteMachine as jest.Mock).mockResolvedValue(null);

      await machineController.deleteMachine(req, res);

      expect(machineService.deleteMachine).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        message: MACHINE_RESPONSE_MESSAGES.NOT_FOUND,
      });
    });
  });
});
