import { CreateDashboardSchemaDto, GetDashboardsSchemaDto, UpdateDashboardSchemaDto } from '@src/validators';


import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';
import { DashboardModel } from '@src/models';
import { IDashboardDocument } from '@src/models/dashboard.model';

class DashboardRepository {
  async create(data: CreateDashboardSchemaDto): Promise<IDashboardDocument> {
    Logger.info('Dashboard - repositories - create');
    return DashboardModel.create(data);
  }

  public async find(query: GetDashboardsSchemaDto): Promise<IDashboardDocument[]> {
    Logger.info('Dashboard - repository - find');
    return DashboardModel.find(query).exec();
  }
  async findById(dashboardId: string): Promise<IDashboardDocument | null> {
    Logger.info('Dashboard - repositories - findById');
    return DashboardModel.findById(dashboardId).exec();
  }

  async findByIdAndUpdate(id: string, data: UpdateDashboardSchemaDto): Promise<IDashboardDocument | null> {
    Logger.info('Dashboard - repositories - findByIdAndUpdate');
    return DashboardModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async update(id: string, data: UpdateDashboardSchemaDto): Promise<IDashboardDocument | null> {
    Logger.info('Dashboard - repositories - findByIdAndUpdate');
    return DashboardModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<IDashboardDocument | null> {
    Logger.info('Dashboard - repositories - delete');
    return DashboardModel.findByIdAndDelete(id).exec();
  }

  async aggregate(pipeline: PipelineStage[]): Promise<IDashboardDocument[]> {
    Logger.info('Dashboard - repository - aggregate');
    return DashboardModel.aggregate(pipeline).exec();
  }
}

export default DashboardRepository;
