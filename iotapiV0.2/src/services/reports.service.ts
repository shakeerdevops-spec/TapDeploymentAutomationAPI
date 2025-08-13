import { GetReportsByConfigIdDto, GetReportsDataDto } from '@src/validators';
import { IReport, IReportsDetails, IReportsSummary } from '@src/interfaces';
import { getReportsDataAggregation, getReportsSummaryAggregation } from '@src/aggregations/tagHistory';

import ReportsConfigService from './reportsConfig.service';
import { TagHistoryRepository } from '@src/repositories';
import clickHouseClient from '@src/clickhouse';
import { getReportsQuery } from '@src/clickhouse/queries/reports';

class ReportsService {
  private tagHistoryRepository: TagHistoryRepository;
  private reportsConfigService: ReportsConfigService; // Placeholder for the actual type of reportsConfigService

  constructor(
    tagHistoryRepository: TagHistoryRepository = new TagHistoryRepository(),
    reportsConfigService: ReportsConfigService = new ReportsConfigService(),
  ) {
    this.tagHistoryRepository = tagHistoryRepository;
    this.reportsConfigService = reportsConfigService;
  }

  public async getReportsData(reqBody: GetReportsDataDto): Promise<IReportsDetails> {
    let response: IReportsDetails = {
      data: [],
      totalRecordsLength: 0,
      currentRecordsLength: 0,
      reportsSummary: [{}],
      tableColumns: [],
    };
    const aggregation = getReportsDataAggregation(reqBody, true);
    const totalRecords = await this.tagHistoryRepository.aggregate(aggregation);
    if (totalRecords?.length > 0) {
      const reportsAggregation = getReportsDataAggregation(reqBody, false);
      const resp = (await this.tagHistoryRepository.aggregate(reportsAggregation)) as unknown as IReport[];
      const summaryAggregation = getReportsSummaryAggregation(reqBody);
      const summary = (await this.tagHistoryRepository.aggregate(summaryAggregation)) as unknown as IReportsSummary[];
      response.data = resp;
      response.totalRecordsLength = totalRecords?.length;
      response.currentRecordsLength = resp.length;
      response.reportsSummary = summary;
    }
    return response;
  }

  public async getReportsDataByConfigId(reqBody: GetReportsByConfigIdDto): Promise<IReportsDetails> {
    let response: IReportsDetails = {
      data: [],
      totalRecordsLength: 0,
      currentRecordsLength: 0,
      reportsSummary: [{}],
      tableColumns: [],
    };
    const { configId, start: page = 1, limit = 10 } = reqBody;
    const resp = await this.reportsConfigService.getConfiguredTagsByConfigId(configId);
    if (resp?.tags && resp?.tags?.length > 0) {
      const { query } = getReportsQuery(resp, limit, page);
      const tagData = await clickHouseClient.getTableData(query);

      if (tagData?.data?.length > 0) {
        response.data = tagData?.data;
        response.totalRecordsLength = tagData.rows_before_limit_at_least || tagData.rows;
        response.currentRecordsLength = tagData.rows;
      }
    }

    return response;
  }
}

export default ReportsService;
