import { AlarmHistoryModel } from '@src/models';
import { CreateAlarmHistoryDto } from '@src/validators';
import { IAlarmHistoryDocument } from '@src/models/alarmHistory.model';
import { IAlarmHistoryEachDocument } from '@src/interfaces';
import { PipelineStage } from 'mongoose';

class AlarmHistoryRepository {
  // Method for creating alarm history
  async createAlarmHistory(data: CreateAlarmHistoryDto): Promise<IAlarmHistoryDocument> {
    return AlarmHistoryModel.create(data);
  }

  // Basic find methods
  async aggregateAlarmHistory(pipeline: PipelineStage[]): Promise<IAlarmHistoryEachDocument[]> {
    return AlarmHistoryModel.aggregate(pipeline).exec();
  }

  async findById(id: string): Promise<IAlarmHistoryDocument | null> {
    return AlarmHistoryModel.findById(id).exec();
  }
}
export default AlarmHistoryRepository;
