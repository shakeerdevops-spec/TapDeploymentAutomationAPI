import { CreateAlarmHistoryDto, GetAlarmHistorysDto } from '@src/validators';
import { IAlarmHistory, IAlarmHistoryResp } from '@src/interfaces';

import { AlarmHistoryRepository } from '@src/repositories';
import { getAlarmHistoryAggregation } from '@src/aggregations';

class AlarmHistoryService {
  private alarmHistoryRepository: AlarmHistoryRepository;

  constructor(alarmHistoryRepository: AlarmHistoryRepository = new AlarmHistoryRepository()) {
    this.alarmHistoryRepository = alarmHistoryRepository;
  }

  public async createAlarmHistory(alarmHistoryData: CreateAlarmHistoryDto): Promise<IAlarmHistory> {
    return this.alarmHistoryRepository.createAlarmHistory(alarmHistoryData);
  }

  public async getAlarmHistory(body: GetAlarmHistorysDto): Promise<IAlarmHistoryResp> {
    let response: IAlarmHistoryResp = {
      data: [],
      totalRecordsLength: 0,
      currentRecordsLength: 0,
    };
    const aggregation = getAlarmHistoryAggregation(body, true);
    const totalRecords = await this.alarmHistoryRepository.aggregateAlarmHistory(aggregation);
    if (totalRecords.length > 0) {
      const aggregation = getAlarmHistoryAggregation(body, false);
      const resp = await this.alarmHistoryRepository.aggregateAlarmHistory(aggregation);
      response.data = resp;
      response.totalRecordsLength = totalRecords?.length;
      response.currentRecordsLength = resp.length;
    }
    return response;
  }

  public async getAlarmHistoryById(id: string): Promise<IAlarmHistory | null> {
    return this.alarmHistoryRepository.findById(id);
  }
}

export default AlarmHistoryService;
