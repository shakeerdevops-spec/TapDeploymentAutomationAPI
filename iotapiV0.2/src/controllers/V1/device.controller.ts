import { DEVICE_RESPONSE_MESSAGES, HttpStatusCodes } from '@src/constants';
import { NextFunction, Request, Response } from 'express';

import { BaseController } from './base.controller';
import { DeviceService } from '@src/services';
import Logger from '@src/common/logger/logger';

class DeviceController extends BaseController {
  private deviceService: DeviceService;

  constructor(deviceService: DeviceService = new DeviceService()) {
    super();
    this.deviceService = deviceService;
  }

  createDevice = async (req: Request, res: Response, _next: NextFunction): Promise<void> => {
    Logger.info('Device - controller - createDevice');
    try {
      const device = await this.deviceService.createDevice(req);
      this.handleCreated(res, device, DEVICE_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      // next(error);
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DEVICE_RESPONSE_MESSAGES.ERROR);
    }
  };

  getDevices = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Device - controller - getDevices');
    try {
      const devices = await this.deviceService.getDevices(req);
      this.handleSuccess(res, devices);
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DEVICE_RESPONSE_MESSAGES.ERROR);
    }
  };
  getNotConnectedDevices = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Device - controller - getNotConnectedDevices');
    try {
      const devices = await this.deviceService.getNotConnectedDevices(req);
      this.handleSuccess(res, devices);
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DEVICE_RESPONSE_MESSAGES.ERROR);
    }
  };
  getDeviceById = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Device - controller - getDeviceById');
    try {
      const device = await this.deviceService.getDeviceById(req.params.deviceId);
      if (device) {
        this.handleSuccess(res, device);
      } else {
        this.handleNotFound(res, DEVICE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DEVICE_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateDevice = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Device - controller - updateDevice');
    try {
      const device = await this.deviceService.updateDevice(req);
      if (device) {
        this.handleCreated(res, device, DEVICE_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, DEVICE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DEVICE_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteDevice = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Device - controller - deleteDevice');
    try {
      const device = await this.deviceService.deleteDevice(req);
      if (device) {
        this.handleSuccess(res, req.params.deviceId, HttpStatusCodes.OK, DEVICE_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleNotFound(res, DEVICE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DEVICE_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default DeviceController;
