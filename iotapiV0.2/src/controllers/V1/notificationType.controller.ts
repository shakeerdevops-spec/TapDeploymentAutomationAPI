import { HttpStatusCodes, NOTIFICATION_TYPE_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { NotificationTypeService } from '@src/services';

class NotificationTypeController extends BaseController {
  private notificationTypeService: NotificationTypeService;
  constructor(notificationTypeService: NotificationTypeService = new NotificationTypeService()) {
    super();
    this.notificationTypeService = notificationTypeService;
  }
  createNotificationType = async (req: Request, res: Response): Promise<void> => {
    try {
      const notificationType = await this.notificationTypeService.createNotificationType(req.body);

      this.handleCreated(res, notificationType, NOTIFICATION_TYPE_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, NOTIFICATION_TYPE_RESPONSE_MESSAGES.ERROR);
    }
  };

  getNotificationType = async (_req: Request, res: Response): Promise<void> => {
    try {
      const notificationType = await this.notificationTypeService.getNotificationType();
      this.handleSuccess(res, notificationType);
    } catch (error) {
      this.handleError(res, 500, NOTIFICATION_TYPE_RESPONSE_MESSAGES.ERROR);
    }
  };
  getNotificationTypeById = async (req: Request, res: Response): Promise<void> => {
    try {
      const notificationType = await this.notificationTypeService.getNotificationTypeById(req.params.id);
      if (notificationType) {
        this.handleSuccess(res, notificationType);
      } else {
        this.handleNotFound(res, NOTIFICATION_TYPE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, NOTIFICATION_TYPE_RESPONSE_MESSAGES.ERROR);
    }
  };
  updateNotificationType = async (req: Request, res: Response): Promise<void> => {
    try {
      const notificationType = await this.notificationTypeService.updateNotificationType(req.params.id, req.body);
      if (notificationType) {
        this.handleCreated(res, notificationType, NOTIFICATION_TYPE_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, NOTIFICATION_TYPE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, NOTIFICATION_TYPE_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteNotificationType = async (req: Request, res: Response): Promise<void> => {
    try {
      const notificationType = await this.notificationTypeService.deleteNotificationType(req.params.id);
      if (notificationType) {
        this.handleSuccess(res, req.params.id, HttpStatusCodes.OK, NOTIFICATION_TYPE_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        res.status(HttpStatusCodes.NOT_FOUND).json({ message: NOTIFICATION_TYPE_RESPONSE_MESSAGES.NOT_FOUND });
      }
    } catch (error) {
      this.handleError(res, 500, NOTIFICATION_TYPE_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default NotificationTypeController;
