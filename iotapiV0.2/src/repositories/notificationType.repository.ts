import { CreateNotificationTypeDto, GetNotificationTypesDto, UpdateNotificationTypeDto } from '@src/validators';

import { INotificationTypeDocument } from '@src/models/notificationType.model';
import { NotificationTypeModel } from '@src/models';
import { PipelineStage } from 'mongoose';

class NotificationTypeRepository {
  async createNotificationType(data: CreateNotificationTypeDto): Promise<INotificationTypeDocument> {
    return NotificationTypeModel.create(data);
  }

  async find(query: GetNotificationTypesDto): Promise<INotificationTypeDocument[]> {
    return NotificationTypeModel.find(query).exec();
  }

  async findById(id: string): Promise<INotificationTypeDocument | null> {
    return NotificationTypeModel.findById(id).exec();
  }

  async updateNotificationType(id: string, data: UpdateNotificationTypeDto): Promise<INotificationTypeDocument | null> {
    return NotificationTypeModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<INotificationTypeDocument | null> {
    return NotificationTypeModel.findByIdAndUpdate(id).exec();
  }

  async aggregate(pipeline: PipelineStage[]): Promise<INotificationTypeDocument[]> {
    return NotificationTypeModel.aggregate(pipeline).exec();
  }
}

export default NotificationTypeRepository;
