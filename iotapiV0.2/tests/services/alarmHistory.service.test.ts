import {
  AGGREGATION_PIPELINE,
  ALARM_HISTORY_ID,
  CREATE_ALARM_HISTORY_DATA,
  GET_ALARM_HISTORY_DETAILS_RESP,
  GET_ALARM_HISTORY_QUERY,
  GET_ALARM_HISTORY_RESPONSE,
} from '../mock';
import { CreateAlarmHistoryDto, GetAlarmHistorysDto } from '../../src/validators/alarmHistory.validator';

import AlarmHistoryRepository from '../../src/repositories/alarmHistory.repository';
import AlarmHistoryService from '../../src/services/alarmHistory.service';
import { IAlarmHistoryDocument } from '../../src/models/alarmHistory.model';

jest.mock('../../src/repositories/alarmHistory.repository.ts');

describe('AlarmHistoryService', () => {
  let alarmHistoryRepository: jest.Mocked<AlarmHistoryRepository>;
  let alarmHistoryService: AlarmHistoryService;

  beforeEach(() => {
    alarmHistoryRepository = new AlarmHistoryRepository() as jest.Mocked<AlarmHistoryRepository>;
    alarmHistoryService = new AlarmHistoryService(alarmHistoryRepository);
  });

  describe('createAlarmHistory', () => {
    it('should create an alarmHistory successfully', async () => {
      const alarmHistoryData = CREATE_ALARM_HISTORY_DATA as CreateAlarmHistoryDto;
      const createdAlarmHistory = {
        ALARM_HISTORY_ID,
        ...alarmHistoryData,
      } as Partial<IAlarmHistoryDocument>;

      (alarmHistoryRepository.createAlarmHistory as jest.Mock).mockResolvedValue(createdAlarmHistory);

      const result = await alarmHistoryService.createAlarmHistory(alarmHistoryData);

      expect(alarmHistoryRepository.createAlarmHistory).toHaveBeenCalledWith(alarmHistoryData);
      expect(result).toEqual(createdAlarmHistory);
    });

    it('should create an alarmHistory successfully', async () => {
      const alarmHistoryData = {
        tagAddress: 2,
        value: 80,
        description: 'high',
      } as CreateAlarmHistoryDto;

      const createdAlarmHistory = {
        ALARM_HISTORY_ID,
        ...alarmHistoryData,
      };

      (alarmHistoryRepository.createAlarmHistory as jest.Mock).mockResolvedValue(createdAlarmHistory);

      const result = await alarmHistoryService.createAlarmHistory(alarmHistoryData);

      expect(alarmHistoryRepository.createAlarmHistory).toHaveBeenCalledWith(alarmHistoryData);
      expect(result).toEqual(createdAlarmHistory);
    });
  });
  describe('getAlarmHistory', () => {
    it('should return a list of alarmHistory', async () => {
      const body: GetAlarmHistorysDto = GET_ALARM_HISTORY_QUERY;
      const expectedResponse = GET_ALARM_HISTORY_RESPONSE;

      alarmHistoryRepository.aggregateAlarmHistory = jest.fn().mockResolvedValue(expectedResponse);

      const result = await alarmHistoryService.getAlarmHistory(body);
      expect(alarmHistoryRepository.aggregateAlarmHistory).toHaveBeenCalled();
      expect(alarmHistoryRepository.aggregateAlarmHistory).toHaveBeenCalledWith(AGGREGATION_PIPELINE);
      expect(result).toEqual(expectedResponse);
    });
  });

  describe('getAlarmHistoryById', () => {
    it('should return an AlarmHistory by ID', async () => {
      const alarmHistoryId = ALARM_HISTORY_ID as string;
      const alarmHistory = GET_ALARM_HISTORY_DETAILS_RESP as Partial<IAlarmHistoryDocument>;

      (alarmHistoryRepository.findById as jest.Mock).mockResolvedValue(alarmHistory as IAlarmHistoryDocument);

      const result = await alarmHistoryService.getAlarmHistoryById(alarmHistoryId);

      expect(alarmHistoryRepository.findById).toHaveBeenCalledWith(alarmHistoryId);
      expect(result).toEqual(alarmHistory);
    });

    it('should return null if alarmHistory not found', async () => {
      const alarmHistoryId = ALARM_HISTORY_ID as string;

      (alarmHistoryRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await alarmHistoryService.getAlarmHistoryById(alarmHistoryId);

      expect(alarmHistoryRepository.findById).toHaveBeenCalledWith(alarmHistoryId);
      expect(result).toBeNull();
    });
  });
});
