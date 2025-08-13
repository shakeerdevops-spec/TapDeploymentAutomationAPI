import { CreateReportsConfigDto, GetReportsConfigDto } from '@src/validators';
import { IReportConfig, IReportConfigTags } from '@src/interfaces';
import { getConfiguredTagsByConfigIdAggregation, getReportsConfigAggregation } from '@src/aggregations';

import { IUserDocument } from '@src/models/user.model';
import { ReportsConfigRepository } from '@src/repositories';
import { Request } from 'express';
import { STATUSES } from '@src/constants';

class ReportsConfigService {
  private reportsConfigRepository: ReportsConfigRepository;

  constructor(reportsConfigRepository: ReportsConfigRepository = new ReportsConfigRepository()) {
    this.reportsConfigRepository = reportsConfigRepository;
  }
  public async createReportsConfig(reportsConfigData: CreateReportsConfigDto): Promise<IReportConfig> {
    const formattedData = {
      ...reportsConfigData,
      startTime: new Date(reportsConfigData.startTime),
      endTime: reportsConfigData.endTime ? new Date(reportsConfigData.endTime) : undefined,
    };
    return this.reportsConfigRepository.createReportsConfig(formattedData);
  }

  public async getReportsConfig(req: Request): Promise<IReportConfig[]> {
    const query = req.query as unknown as GetReportsConfigDto;
    const { clientId } = req.user as unknown as IUserDocument;

    if (clientId) {
      query.clientId = clientId as unknown as string;
    }

    const aggregationPipeline = getReportsConfigAggregation(query);
    return this.reportsConfigRepository.aggregate(aggregationPipeline);
  }

  public async getReportsConfigById(reportsConfigId: string): Promise<IReportConfig | null> {
    return this.reportsConfigRepository.findById(reportsConfigId);
  }

  public async getConfiguredTagsByConfigId(reportsConfigId: string): Promise<IReportConfigTags | null> {
    const aggregation = getConfiguredTagsByConfigIdAggregation(reportsConfigId);
    const resp = (await this.reportsConfigRepository.aggregate(aggregation)) as unknown as IReportConfigTags[];
    if (resp.length > 0) {
      return resp[0];
    }
    return null;
  }

  public async updateReportsConfig(
    reportsConfigId: string,
    updateData: Partial<IReportConfig>,
  ): Promise<IReportConfig | null> {
    return this.reportsConfigRepository.updateReportsConfig(reportsConfigId, updateData);
  }

  public async deleteReportsConfig(reportsConfigId: string): Promise<IReportConfig | null> {
    return this.reportsConfigRepository.updateReportsConfig(reportsConfigId, { status: STATUSES.INACTIVE });
  }
}

export default ReportsConfigService;
