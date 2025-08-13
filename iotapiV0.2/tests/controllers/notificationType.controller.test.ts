import {
  CREATE_NOTIFICATION_TYPE_REQ,
  DELETE_NOTIFICATION_TYPE_REQ_DATA,
  GET_NOTIFICATION_TYPE_DETAILS_REQ,
  GET_NOTIFICATION_TYPE_DETAILS_RESP,
  GET_NOTIFICATION_TYPE_RESPONSE,
  UPDATE_NOTIFICATION_TYPE_REQ_DATA,
} from '../mock/notificationType.mock';
import { Request, Response } from 'express';

import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';
import { NOTIFICATION_TYPE_RESPONSE_MESSAGES } from '../../src/constants/notificationType.constants';
import NotificationTypeController from '../../src/controllers/V1/notificationType.controller';
import NotificationTypeService from '../../src/services/notificationType.service';

jest.mock('../../src/services/notificationType.service.ts');

describe('NotificationTypeController', () => {
  let notificationTypeService: jest.Mocked<NotificationTypeService>;
  let notificationTypeController: NotificationTypeController;
  beforeEach(() => {
    notificationTypeService = new NotificationTypeService() as jest.Mocked<NotificationTypeService>;
    notificationTypeController = new NotificationTypeController(notificationTypeService);
  });

  describe('createNotificationType', () => {
    it('should create a   notification type and return success', async () => {
      const req = CREATE_NOTIFICATION_TYPE_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createNotificationType = { id: '1', ...req.body };
      (notificationTypeService.createNotificationType as jest.Mock).mockResolvedValue(createNotificationType);

      await notificationTypeController.createNotificationType(req, res);

      expect(notificationTypeService.createNotificationType).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: NOTIFICATION_TYPE_RESPONSE_MESSAGES.CREATE_SUCCESS,
        data: createNotificationType,
        statusCode: 201,
      });
    });
  });

  describe('getNotificationType', () => {
    it('should return a list of notificationType ', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const notificationType = GET_NOTIFICATION_TYPE_RESPONSE;
      (notificationTypeService.getNotificationType as jest.Mock).mockResolvedValue(notificationType);

      await notificationTypeController.getNotificationType(req, res);

      expect(notificationTypeService.getNotificationType).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: notificationType,
        count: notificationType.length,
        statusCode: 200,
      });
    });
  });

  describe('getNotificationTypeById', () => {
    it('should return a notification type  by ID', async () => {
      const req = GET_NOTIFICATION_TYPE_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const notificationType = GET_NOTIFICATION_TYPE_DETAILS_RESP;
      (notificationTypeService.getNotificationTypeById as jest.Mock).mockResolvedValue(notificationType);

      await notificationTypeController.getNotificationTypeById(req, res);

      expect(notificationTypeService.getNotificationTypeById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: notificationType,
      });
    });

    it('should return 404 if notificationType  not found', async () => {
      const req = GET_NOTIFICATION_TYPE_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (notificationTypeService.getNotificationTypeById as jest.Mock).mockResolvedValue(null);

      await notificationTypeController.getNotificationTypeById(req, res);

      expect(notificationTypeService.getNotificationTypeById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: NOTIFICATION_TYPE_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('updateNotificationType', () => {
    it('should update a notification type and return success', async () => {
      const req = UPDATE_NOTIFICATION_TYPE_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;
      const updatedNotificationType = { id: '1', ...req.body };
      (notificationTypeService.updateNotificationType as jest.Mock).mockResolvedValue(updatedNotificationType);

      await notificationTypeController.updateNotificationType(req, res);

      expect(notificationTypeService.updateNotificationType).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: NOTIFICATION_TYPE_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        data: updatedNotificationType,
        statusCode: 201,
      });
    });

    it('should return 404 if notification notification type  not found', async () => {
      const req = UPDATE_NOTIFICATION_TYPE_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (notificationTypeService.updateNotificationType as jest.Mock).mockResolvedValue(null);

      await notificationTypeController.updateNotificationType(req, res);

      expect(notificationTypeService.updateNotificationType).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: NOTIFICATION_TYPE_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('deleteNotificationType', () => {
    it('should delete a notification type type  and return success', async () => {
      const req = DELETE_NOTIFICATION_TYPE_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (notificationTypeService.deleteNotificationType as jest.Mock).mockResolvedValue({ id: '1' });

      await notificationTypeController.deleteNotificationType(req, res);

      expect(notificationTypeService.deleteNotificationType).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        message: NOTIFICATION_TYPE_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
        data: '1',
        error: undefined,
        page: undefined,
        totalRecords: undefined,
      });
    });

    it('should return 404 if notification type not found', async () => {
      const req = DELETE_NOTIFICATION_TYPE_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (notificationTypeService.deleteNotificationType as jest.Mock).mockResolvedValue(null);

      await notificationTypeController.deleteNotificationType(req, res);

      expect(notificationTypeService.deleteNotificationType).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        message: NOTIFICATION_TYPE_RESPONSE_MESSAGES.NOT_FOUND,
      });
    });
  });
});
