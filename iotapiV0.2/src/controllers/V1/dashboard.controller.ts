import { HttpStatusCodes, DASHBOARD_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';
import { BaseController } from './base.controller';
import Logger from '@src/common/logger/logger';
import { DashboardService } from '@src/services';

class DashboardController extends BaseController {
  private dashboardService: DashboardService;

  constructor(dashboardService: DashboardService = new DashboardService()) {
    super();
    this.dashboardService = dashboardService;
  }

  createDashboard = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('Dashboard - controller - createDashboard');
      const dashboard = await this.dashboardService.createDashboard(req.body);
      this.handleCreated(res, dashboard, DASHBOARD_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DASHBOARD_RESPONSE_MESSAGES.ERROR);
    }
  };

  getDashboard = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Dashboard - controller - getDashboard');
    try {
      const dashboards = await this.dashboardService.getDashboardsWithAggregation(req);
      this.handleSuccess(res, dashboards);
    } catch (error) {
      res.status(500).json({ message: DASHBOARD_RESPONSE_MESSAGES.ERROR });
    }
  };

  getDashboardById = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Dashboard - controller - getDashboardById');
    try {
      const dashboardId = req.params.dashboardId;
      const dashboard = await this.dashboardService.getDashboardById(dashboardId);
      if (dashboard) {
        this.handleSuccess(res, dashboard);
      } else {
        this.handleNotFound(res, DASHBOARD_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      Logger.error('Error in getDashboardById:', error);
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DASHBOARD_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateDashboard = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Device - controller - updateDevice');
    try {
      const dashboard = await this.dashboardService.updateDashboard(req);
      if (dashboard) {
        this.handleCreated(res, dashboard, DASHBOARD_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, DASHBOARD_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DASHBOARD_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteDashboard = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('Dashboard - controller - deleteDashboard');
      const dashboardId = req.params.dashboardId;
      const deletedDashboard = await this.dashboardService.deleteDashboard(dashboardId);
      if (deletedDashboard) {
        this.handleSuccess(res, deletedDashboard, HttpStatusCodes.OK, DASHBOARD_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleNotFound(res, DASHBOARD_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      Logger.error('Delete Dashboard Error', error);
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, DASHBOARD_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default DashboardController;
