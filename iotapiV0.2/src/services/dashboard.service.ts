import { CreateDashboardSchemaDto, GetDashboardsSchemaDto, UpdateDashboardSchemaDto } from '@src/validators';

import { DashboardRepository } from '@src/repositories';
import { IDashboard } from '@src/interfaces';
import { IUserDocument } from '@src/models/user.model';
import Logger from '@src/common/logger/logger';
import { Request } from 'express';
import { STATUSES } from '@src/constants';
import { getDashboardsAggregation } from '@src/aggregations';

class DashboardService {
  private dashboardRepository: DashboardRepository;

  constructor(dashboardRepository: DashboardRepository = new DashboardRepository()) {
    this.dashboardRepository = dashboardRepository;
  }

  public async createDashboard(dashboardData: CreateDashboardSchemaDto): Promise<IDashboard> {
    Logger.info('Dashboard - service - createDashboard');
    return this.dashboardRepository.create(dashboardData);
  }

  public async getDashboardById(dashboardId: string): Promise<IDashboard | null> {
    Logger.info('Dashboard - service - getDashboardById');
    return this.dashboardRepository.findById(dashboardId);
  }

  public async updateDashboard(req: Request): Promise<IDashboard | null> {
    Logger.info('Device - service - updateDevice');
    const dashboardId = req.params.dashboardId;
    const updateData: UpdateDashboardSchemaDto = req.body;

    const resp = await this.dashboardRepository.update(dashboardId, updateData);
    return resp;
  }

  public async deleteDashboard(dashboardId: string): Promise<IDashboard | null> {
    Logger.info('Dashboard - service - deleteDashboard');
    return this.dashboardRepository.findByIdAndUpdate(dashboardId, { status: STATUSES.INACTIVE });
  }

  public async getDashboardsWithAggregation(req: Request): Promise<IDashboard[]> {
    Logger.info('Dashboard - service - getDashboardsWithAggregation');
    const { clientId } = req.user as unknown as IUserDocument;
    const reqData = req.query as unknown as GetDashboardsSchemaDto;
    const query: Record<string, any> = {
      status: STATUSES.ACTIVE,
      clientId,
      ...reqData,
    };
    const aggregation = getDashboardsAggregation(query);
    const result = await this.dashboardRepository.aggregate(aggregation);
    return result;
  }
}

export default DashboardService;
