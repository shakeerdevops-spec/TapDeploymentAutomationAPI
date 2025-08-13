import { CreateFormattedConfigDto, UpdateReportsFormattedConfigDto } from '@src/validators';

import { IReportConfigDocument } from '@src/models/reportsConfig.model';
import { PipelineStage } from 'mongoose';
import { ReportsConfigModel } from '@src/models';

class ReportsConfigRepository {
  async createReportsConfig(data: CreateFormattedConfigDto): Promise<IReportConfigDocument> {
    return ReportsConfigModel.create(data);
  }

  async findById(id: string): Promise<IReportConfigDocument | null> {
    return ReportsConfigModel.findById(id).exec();
  }

  async updateReportsConfig(id: string, data: UpdateReportsFormattedConfigDto): Promise<IReportConfigDocument | null> {
    return ReportsConfigModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<IReportConfigDocument | null> {
    return ReportsConfigModel.findByIdAndUpdate(id).exec();
  }
  async aggregate(pipeline: PipelineStage[]): Promise<IReportConfigDocument[]> {
    return ReportsConfigModel.aggregate(pipeline).exec();
  }
}

export default ReportsConfigRepository;
