import {
  CREATE_DEVICE_REQ,
  DELETE_DEVICE_REQ_DATA,
  DEVICE_ID,
  GET_DEVICES_RESPONSE,
  GET_DEVICE_DETAILS_REQ,
  GET_DEVICE_DETAILS_RESP,
  UPDATE_DEVICE_REQ_DATA,
} from '../mock';
import { Request, Response } from 'express';

import { DEVICE_RESPONSE_MESSAGES } from '../../src/constants';
import DeviceController from '../../src/controllers/V1/device.controller';
import DeviceService from '../../src/services/device.service';
import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';

jest.mock('../../src/services/device.service');

describe('DeviceController', () => {
  let deviceService: jest.Mocked<DeviceService>;
  let deviceController: DeviceController;

  beforeEach(() => {
    deviceService = new DeviceService() as jest.Mocked<DeviceService>;
    deviceController = new DeviceController(deviceService);
  });

  describe('createDevice', () => {
    it('should create a device and return success', async () => {
      const req = CREATE_DEVICE_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createdDevice = { id: '1', ...req.body };
      (deviceService.createDevice as jest.Mock).mockResolvedValue(createdDevice);

      await deviceController.createDevice(req, res);

      expect(deviceService.createDevice).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.CREATED,
        data: createdDevice,
        message: DEVICE_RESPONSE_MESSAGES.CREATE_SUCCESS,
      });
    });
  });

  describe('getDevices', () => {
    it('should return a list of devices', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const devices = GET_DEVICES_RESPONSE;
      (deviceService.getDevicesByGateway as jest.Mock).mockResolvedValue(devices);

      await deviceController.getDevicesByGateway(req, res);

      expect(deviceService.getDevicesByGateway).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: devices,
        count: devices.length,
      });
    });
  });

  describe('getDeviceById', () => {
    it('should return a device by ID', async () => {
      const req = GET_DEVICE_DETAILS_REQ as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const device = GET_DEVICE_DETAILS_RESP;
      (deviceService.getDeviceById as jest.Mock).mockResolvedValue(device);

      await deviceController.getDeviceById(req, res);

      expect(deviceService.getDeviceById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: device,
      });
    });

    it('should return 404 if device not found', async () => {
      const req = GET_DEVICE_DETAILS_REQ as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (deviceService.getDeviceById as jest.Mock).mockResolvedValue(null);

      await deviceController.getDeviceById(req, res);

      expect(deviceService.getDeviceById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: DEVICE_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });

  describe('updateDevice', () => {
    it('should update a device and return success', async () => {
      const req = UPDATE_DEVICE_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const updatedDevice = { id: '1', ...req.body };
      (deviceService.updateDevice as jest.Mock).mockResolvedValue(updatedDevice);

      await deviceController.updateDevice(req, res);

      expect(deviceService.updateDevice).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.CREATED,
        data: updatedDevice,
        message: DEVICE_RESPONSE_MESSAGES.UPDATE_SUCCESS,
      });
    });

    it('should return 404 if device not found', async () => {
      const req = UPDATE_DEVICE_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (deviceService.updateDevice as jest.Mock).mockResolvedValue(null);

      await deviceController.updateDevice(req, res);

      expect(deviceService.updateDevice).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: DEVICE_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });

  describe('deleteDevice', () => {
    it('should delete a device and return success', async () => {
      const req = DELETE_DEVICE_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (deviceService.deleteDevice as jest.Mock).mockResolvedValue({ id: '1' });

      await deviceController.deleteDevice(req, res);

      expect(deviceService.deleteDevice).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: DEVICE_ID,
        message: DEVICE_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
      });
    });

    it('should return 404 if device not found', async () => {
      const req = DELETE_DEVICE_REQ_DATA as unknown as Request; // Cast to unknown then to Request
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (deviceService.deleteDevice as jest.Mock).mockResolvedValue(null);

      await deviceController.deleteDevice(req, res);

      expect(deviceService.deleteDevice).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        message: DEVICE_RESPONSE_MESSAGES.NOT_FOUND,
        data: null,
      });
    });
  });
});
