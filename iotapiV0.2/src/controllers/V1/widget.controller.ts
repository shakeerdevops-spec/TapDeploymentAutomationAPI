import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { WIDGET_RESPONSE_MESSAGES } from '@src/constants';
import { WidgetService } from '@src/services';

class WidgetController extends BaseController {
  private widgetService: WidgetService;

  constructor(widgetService: WidgetService = new WidgetService()) {
    super();
    this.widgetService = widgetService;
  }

  createWidgets = async (req: Request, res: Response): Promise<void> => {
    try {
      const widgets = await this.widgetService.createWidgets(req.body);
      this.handleCreated(res, widgets, WIDGET_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, WIDGET_RESPONSE_MESSAGES.ERROR);
    }
  };

  getWidgets = async (req: Request, res: Response): Promise<void> => {
    try {
      const widgets = await this.widgetService.getWidgets(req);
      this.handleSuccess(res, widgets);
    } catch (error) {
      this.handleError(res, 500, WIDGET_RESPONSE_MESSAGES.ERROR);
    }
  };

  getWidgetsByDashboardId = async (req: Request, res: Response): Promise<void> => {
    try {
      const widgets = await this.widgetService.getWidgetsByDashboardId(req.params?.dashboardId);
      this.handleSuccess(res, widgets);
    } catch (error) {
      this.handleError(res, 500, WIDGET_RESPONSE_MESSAGES.ERROR);
    }
  };

  getWidgetById = async (req: Request, res: Response): Promise<void> => {
    try {
      const widget = await this.widgetService.getWidgetById(req.params?.id);
      if (widget) {
        this.handleSuccess(res, widget);
      } else {
        this.handleNotFound(res, WIDGET_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, WIDGET_RESPONSE_MESSAGES.ERROR);
    }
  };

  createAndUpdateWidget = async (req: Request, res: Response): Promise<void> => {
    try {
      const widget = await this.widgetService.createAndUpdateWidget(req);
      console.log('🚀 ~ WidgetController ~ createAndUpdateWidget= ~ widget:', widget);
      if (widget) {
        this.handleSuccess(res, widget);
      } else {
        this.handleNotFound(res, WIDGET_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, WIDGET_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default WidgetController;
