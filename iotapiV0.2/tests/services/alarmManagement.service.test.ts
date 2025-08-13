import {
  ALARM_MANAGEMENT_ID,
  CREATE_ALARM_MANAGEMENT_DATA,
  GET_ALARM_MANAGEMENT_DETAILS_RESP,
  GET_ALARM_MANAGEMENT_RESPONSE,
  UPDATE_ALARM_MANAGEMENT_DATA,
} from '../mock/alarmManagement.mock';
import { CreateAlarmManagementDto, UpdateAlarmManagementDto } from '../../src/validators/alarmManagement.validator';

import AlarmManagementRepository from '../../src/repositories/alarmManagement.repository';
import AlarmManagementService from '../../src/services/alarmManagement.service';
import { IAlarmManagementDocument } from '../../src/models/alarmManagement.model';
import { STATUSES } from '../../src/constants';

jest.mock('../../src/repositories/alarmManagement.repository.ts');

describe('AlarmManagementService', () => {
  let alarmManagementRepository: jest.Mocked<AlarmManagementRepository>;
  let alarmManagementService: AlarmManagementService;

  beforeEach(() => {
    alarmManagementRepository = new AlarmManagementRepository() as jest.Mocked<AlarmManagementRepository>;
    alarmManagementService = new AlarmManagementService(alarmManagementRepository);
  });
  describe('createAlarmManagement', () => {
    it('should create a alarmManagement  successfully', async () => {
      const alarmManagementData = CREATE_ALARM_MANAGEMENT_DATA as CreateAlarmManagementDto;
      const createdAlarmManagement = {
        id: ALARM_MANAGEMENT_ID,
        ...alarmManagementData,
      };

      (alarmManagementRepository.createAlarmManagement as jest.Mock).mockResolvedValue(createdAlarmManagement);

      const result = await alarmManagementService.createAlarmManagement(alarmManagementData);

      expect(alarmManagementRepository.createAlarmManagement).toHaveBeenCalledWith({ ...alarmManagementData });
      expect(result).toEqual(createdAlarmManagement);
    });

    it('should throw an error if creation fails', async () => {
      const alarmManagementData: CreateAlarmManagementDto = {
        notificationTypeId: '66d96cb95fa7e5b4e39249c1',
        value: '8563214785',
      };

      (alarmManagementRepository.createAlarmManagement as jest.Mock).mockRejectedValue(
        new Error('Failed to create alarmManagement '),
      );

      await expect(alarmManagementService.createAlarmManagement(alarmManagementData)).rejects.toThrow(
        'Failed to create alarmManagement ',
      );
    });
  });

  describe('getAlarmManagement', () => {
    it('should return a list of alarmManagement', async () => {
      const AlarmManagementTypes = GET_ALARM_MANAGEMENT_RESPONSE;

      (alarmManagementRepository.find as jest.Mock).mockResolvedValue(AlarmManagementTypes);

      const result = await alarmManagementService.getAlarmManagement();

      expect(alarmManagementRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
      expect(result).toEqual(AlarmManagementTypes);
    });
  });

  describe('getAlarmManagementById', () => {
    it('should return a  AlarmManagement  by ID', async () => {
      const alarmManagementId = ALARM_MANAGEMENT_ID as string;
      const alarmManagement = GET_ALARM_MANAGEMENT_DETAILS_RESP as Partial<IAlarmManagementDocument>;

      (alarmManagementRepository.findById as jest.Mock).mockResolvedValue(alarmManagement as IAlarmManagementDocument);

      const result = await alarmManagementService.getAlarmManagementById(alarmManagementId);

      expect(alarmManagementRepository.findById).toHaveBeenCalledWith(alarmManagementId);
      expect(result).toEqual(alarmManagement);
    });

    it('should return null if alarmManagement   not found', async () => {
      const alarmManagementId = ALARM_MANAGEMENT_ID as string;

      (alarmManagementRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await alarmManagementService.getAlarmManagementById(alarmManagementId);

      expect(alarmManagementRepository.findById).toHaveBeenCalledWith(alarmManagementId);
      expect(result).toBeNull();
    });
  });

  describe('updateAlarmManagement', () => {
    it('should update a AlarmManagement  successfully', async () => {
      const alarmManagementId = ALARM_MANAGEMENT_ID;
      const updateData = UPDATE_ALARM_MANAGEMENT_DATA as UpdateAlarmManagementDto;
      const updatedAlarmManagement = {
        id: alarmManagementId,
        ...updateData,
      } as Partial<IAlarmManagementDocument>;

      (alarmManagementRepository.updateAlarmManagement as jest.Mock).mockResolvedValue(
        updatedAlarmManagement as IAlarmManagementDocument,
      );

      const result = await alarmManagementService.updateAlarmManagement(alarmManagementId, updateData);

      expect(alarmManagementRepository.updateAlarmManagement).toHaveBeenCalledWith(alarmManagementId, updateData);
      expect(result).toEqual(updatedAlarmManagement);
    });

    it('should return null if update fails', async () => {
      const alarmManagementId = ALARM_MANAGEMENT_ID as string;
      const updateData = UPDATE_ALARM_MANAGEMENT_DATA as UpdateAlarmManagementDto;

      (alarmManagementRepository.updateAlarmManagement as jest.Mock).mockResolvedValue(null);

      const result = await alarmManagementService.updateAlarmManagement(alarmManagementId, updateData);

      expect(alarmManagementRepository.updateAlarmManagement).toHaveBeenCalledWith(alarmManagementId, updateData);
      expect(result).toBeNull();
    });
  });

  describe('deleteAlarmManagement', () => {
    it('should delete a AlarmManagement  successfully', async () => {
      const AlarmManagementId = ALARM_MANAGEMENT_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateAlarmManagementDto;
      (alarmManagementRepository.updateAlarmManagement as jest.Mock).mockResolvedValue({
        id: AlarmManagementId,
      } as Partial<IAlarmManagementDocument>);

      const result = await alarmManagementService.deleteAlarmManagement(AlarmManagementId);

      expect(alarmManagementRepository.updateAlarmManagement).toHaveBeenCalledWith(AlarmManagementId, reqData);
      expect(result).toEqual({ id: AlarmManagementId });
    });

    it('should return null if delete fails', async () => {
      const AlarmManagementId = ALARM_MANAGEMENT_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateAlarmManagementDto;
      (alarmManagementRepository.updateAlarmManagement as jest.Mock).mockResolvedValue(null);

      const result = await alarmManagementService.deleteAlarmManagement(AlarmManagementId);

      expect(alarmManagementRepository.updateAlarmManagement).toHaveBeenCalledWith(AlarmManagementId, reqData);
      expect(result).toBeNull();
    });
  });
});
