import { CreateAlarmManagementDto, GetAlarmManagementsDto, UpdateAlarmManagementDto } from '@src/validators';

import { AlarmManagementModel } from '@src/models';
import { IAlarmManagementDocument } from '@src/models/alarmManagement.model';
import { IAlarmRecipients } from '@src/interfaces';
import { PipelineStage } from 'mongoose';

class AlarmManagementRepository {
  async createAlarmManagement(data: CreateAlarmManagementDto): Promise<IAlarmManagementDocument> {
    return AlarmManagementModel.create(data);
  }

  async find(query: GetAlarmManagementsDto): Promise<IAlarmManagementDocument[]> {
    return AlarmManagementModel.find(query).exec();
  }

  async findById(id: string): Promise<IAlarmManagementDocument | null> {
    return AlarmManagementModel.findById(id).exec();
  }

  async updateAlarmManagement(id: string, data: UpdateAlarmManagementDto): Promise<IAlarmManagementDocument | null> {
    return AlarmManagementModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<IAlarmManagementDocument | null> {
    return AlarmManagementModel.findByIdAndUpdate(id).exec();
  }

  async aggregate(pipeline: PipelineStage[]): Promise<IAlarmRecipients[]> {
    return AlarmManagementModel.aggregate(pipeline).exec();
  }
}

export default AlarmManagementRepository;
