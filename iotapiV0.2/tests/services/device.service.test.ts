import {
  CREATE_DEVICE_DATA,
  DEVICE_ID,
  GET_DEVICES_RESPONSE,
  GET_DEVICE_DETAILS_RESP,
  UPDATE_DEVICE_DATA,
  USER,
} from '../mock';
import { CreateDeviceDto, UpdateDeviceDto } from '../../src/validators';

import DeviceRepository from '../../src/repositories/device.repository';
import DeviceService from '../../src/services/device.service';
import { IUserDocument } from '../../src/models/user.model';
import { STATUSES } from '../../src/constants';

jest.mock('../../src/repositories/device.repository.ts');

describe('DeviceService', () => {
  let deviceRepository: jest.Mocked<DeviceRepository>;
  let deviceService: DeviceService;

  beforeEach(() => {
    deviceRepository = new DeviceRepository() as jest.Mocked<DeviceRepository>;
    deviceService = new DeviceService(deviceRepository);
  });

  describe('createDevice', () => {
    it('should create a device and return created device', async () => {
      const req = CREATE_DEVICE_DATA as CreateDeviceDto;

      const createdDevice = { id: DEVICE_ID, ...req, status: STATUSES.ACTIVE };
      (deviceRepository.createDevice as jest.Mock).mockResolvedValue(createdDevice);

      const result = await deviceService.createDevice(req);

      expect(deviceRepository.createDevice).toHaveBeenCalledWith({ ...req });
      expect(result).toEqual(createdDevice);
    });
  });

  describe('getDevices', () => {
    it('should return a list of devices', async () => {
      const devices = GET_DEVICES_RESPONSE;
      (deviceRepository.find as jest.Mock).mockResolvedValue(devices);

      const result = await deviceService.getDevicesByGateway(USER as unknown as IUserDocument);

      expect(deviceRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
      expect(result).toEqual(devices);
    });
  });

  describe('getDeviceById', () => {
    it('should return a device by ID', async () => {
      const deviceId = DEVICE_ID as string;

      const device = GET_DEVICE_DETAILS_RESP;
      (deviceRepository.findById as jest.Mock).mockResolvedValue(device);

      const result = await deviceService.getDeviceById(deviceId);

      expect(deviceRepository.findById).toHaveBeenCalledWith(DEVICE_ID);
      expect(result).toEqual(device);
    });

    it('should return null if device not found', async () => {
      const deviceId = DEVICE_ID as string;

      (deviceRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await deviceService.getDeviceById(deviceId);

      expect(deviceRepository.findById).toHaveBeenCalledWith(DEVICE_ID);
      expect(result).toBeNull();
    });
  });

  describe('updateDevice', () => {
    it('should update a device and return updated device', async () => {
      const deviceId = DEVICE_ID;
      const reqData = UPDATE_DEVICE_DATA as UpdateDeviceDto;

      const updatedDevice = { id: deviceId, ...reqData };
      (deviceRepository.updateDevice as jest.Mock).mockResolvedValue(updatedDevice);

      const result = await deviceService.updateDevice(deviceId, reqData);

      expect(deviceRepository.updateDevice).toHaveBeenCalledWith(DEVICE_ID, reqData);
      expect(result).toEqual(updatedDevice);
    });

    it('should return null if device not found', async () => {
      const deviceId = DEVICE_ID as string;
      const reqData = UPDATE_DEVICE_DATA as UpdateDeviceDto;

      (deviceRepository.updateDevice as jest.Mock).mockResolvedValue(null);

      const result = await deviceService.updateDevice(deviceId, reqData);

      expect(deviceRepository.updateDevice).toHaveBeenCalledWith(DEVICE_ID, reqData);
      expect(result).toBeNull();
    });
  });

  describe('deleteDevice', () => {
    it('should delete a device and return success', async () => {
      const deviceId = DEVICE_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateDeviceDto;
      (deviceRepository.updateDevice as jest.Mock).mockResolvedValue({ id: deviceId });

      const result = await deviceService.deleteDevice(deviceId);

      expect(deviceRepository.updateDevice).toHaveBeenCalledWith(deviceId, reqData);
      expect(result).toEqual({ id: deviceId });
    });

    it('should return null if device not found', async () => {
      const deviceId = DEVICE_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateDeviceDto;
      (deviceRepository.updateDevice as jest.Mock).mockResolvedValue(null);

      const result = await deviceService.deleteDevice(deviceId);

      expect(deviceRepository.updateDevice).toHaveBeenCalledWith(deviceId, reqData);
      expect(result).toBeNull();
    });
  });
});
