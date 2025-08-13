import {
  CREATE_NOTIFICATION_TYPE_DATA,
  GET_NOTIFICATION_TYPE_DETAILS_RESP,
  GET_NOTIFICATION_TYPE_RESPONSE,
  NOTIFICATION_TYPE_ID,
  UPDATE_NOTIFICATION_TYPE_DATA,
} from '../mock/notificationType.mock';
import { CreateNotificationTypeDto, UpdateNotificationTypeDto } from '../../src/validators/notificationType.validator';

import { INotificationTypeDocument } from '../../src/models/notificationType.model';
import NotificationTypeRepository from '../../src/repositories/notificationType.repository';
import NotificationTypeService from '../../src/services/notificationType.service';
import { STATUSES } from '../../src/constants';

jest.mock('../../src/repositories/notificationType.repository.ts');

describe('NotificationTypeService', () => {
  let notificationTypeRepository: jest.Mocked<NotificationTypeRepository>;
  let notificationTypeService: NotificationTypeService;

  beforeEach(() => {
    notificationTypeRepository = new NotificationTypeRepository() as jest.Mocked<NotificationTypeRepository>;
    notificationTypeService = new NotificationTypeService(notificationTypeRepository);
  });
  describe('createNotificationType', () => {
    it('should create a NotificationType  successfully', async () => {
      const NotificationTypeData = CREATE_NOTIFICATION_TYPE_DATA as CreateNotificationTypeDto;
      const createdNotificationType = {
        NOTIFICATION_TYPE_ID,
        ...NotificationTypeData,
      } as Partial<INotificationTypeDocument>;

      (notificationTypeRepository.createNotificationType as jest.Mock).mockResolvedValue(createdNotificationType);

      const result = await notificationTypeService.createNotificationType(NotificationTypeData);

      expect(notificationTypeRepository.createNotificationType).toHaveBeenCalledWith(NotificationTypeData);
      expect(result).toEqual(createdNotificationType);
    });

    it('should throw an error if creation fails', async () => {
      const NotificationTypeData: CreateNotificationTypeDto = {
        notificationType: 'whatsapp',
      };

      (notificationTypeRepository.createNotificationType as jest.Mock).mockRejectedValue(
        new Error('Failed to create NotificationType '),
      );

      await expect(notificationTypeService.createNotificationType(NotificationTypeData)).rejects.toThrow(
        'Failed to create NotificationType ',
      );
    });
  });

  describe('getNotificationType', () => {
    it('should return a list of NotificationType', async () => {
      const NotificationTypeTypes = GET_NOTIFICATION_TYPE_RESPONSE;

      (notificationTypeRepository.find as jest.Mock).mockResolvedValue(NotificationTypeTypes);

      const result = await notificationTypeService.getNotificationType();

      expect(notificationTypeRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
      expect(result).toEqual(NotificationTypeTypes);
    });
  });

  describe('getNotificationTypeById', () => {
    it('should return a  NotificationType  by ID', async () => {
      const NotificationTypeId = NOTIFICATION_TYPE_ID as string;
      const NotificationType = GET_NOTIFICATION_TYPE_DETAILS_RESP as Partial<INotificationTypeDocument>;

      (notificationTypeRepository.findById as jest.Mock).mockResolvedValue(
        NotificationType as INotificationTypeDocument,
      );

      const result = await notificationTypeService.getNotificationTypeById(NotificationTypeId);

      expect(notificationTypeRepository.findById).toHaveBeenCalledWith(NotificationTypeId);
      expect(result).toEqual(NotificationType);
    });

    it('should return null if NotificationType   not found', async () => {
      const NotificationTypeId = NOTIFICATION_TYPE_ID as string;

      (notificationTypeRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await notificationTypeService.getNotificationTypeById(NotificationTypeId);

      expect(notificationTypeRepository.findById).toHaveBeenCalledWith(NotificationTypeId);
      expect(result).toBeNull();
    });
  });

  describe('updateNotificationType', () => {
    it('should update a NotificationType  successfully', async () => {
      const NotificationTypeId = NOTIFICATION_TYPE_ID;
      const updateData = UPDATE_NOTIFICATION_TYPE_DATA as UpdateNotificationTypeDto;
      const updatedNotificationType = {
        id: NotificationTypeId,
        ...updateData,
      } as Partial<INotificationTypeDocument>;

      (notificationTypeRepository.updateNotificationType as jest.Mock).mockResolvedValue(
        updatedNotificationType as INotificationTypeDocument,
      );

      const result = await notificationTypeService.updateNotificationType(NotificationTypeId, updateData);

      expect(notificationTypeRepository.updateNotificationType).toHaveBeenCalledWith(NotificationTypeId, updateData);
      expect(result).toEqual(updatedNotificationType);
    });

    it('should return null if update fails', async () => {
      const NotificationTypeId = NOTIFICATION_TYPE_ID as string;
      const updateData = UPDATE_NOTIFICATION_TYPE_DATA as UpdateNotificationTypeDto;

      (notificationTypeRepository.updateNotificationType as jest.Mock).mockResolvedValue(null);

      const result = await notificationTypeService.updateNotificationType(NotificationTypeId, updateData);

      expect(notificationTypeRepository.updateNotificationType).toHaveBeenCalledWith(NotificationTypeId, updateData);
      expect(result).toBeNull();
    });
  });

  describe('deleteNotificationType', () => {
    it('should delete a NotificationType  successfully', async () => {
      const NotificationTypeId = NOTIFICATION_TYPE_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateNotificationTypeDto;
      (notificationTypeRepository.updateNotificationType as jest.Mock).mockResolvedValue({
        id: NotificationTypeId,
      } as Partial<INotificationTypeDocument>);

      const result = await notificationTypeService.deleteNotificationType(NotificationTypeId);

      expect(notificationTypeRepository.updateNotificationType).toHaveBeenCalledWith(NotificationTypeId, reqData);
      expect(result).toEqual({ id: NotificationTypeId });
    });

    it('should return null if delete fails', async () => {
      const NotificationTypeId = NOTIFICATION_TYPE_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateNotificationTypeDto;
      (notificationTypeRepository.updateNotificationType as jest.Mock).mockResolvedValue(null);

      const result = await notificationTypeService.deleteNotificationType(NotificationTypeId);

      expect(notificationTypeRepository.updateNotificationType).toHaveBeenCalledWith(NotificationTypeId, reqData);
      expect(result).toBeNull();
    });
  });
});
