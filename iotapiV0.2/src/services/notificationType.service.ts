import { CreateNotificationTypeDto } from '@src/validators';
import { INotificationType } from '@src/interfaces';
import { NotificationTypeRepository } from '@src/repositories';
import { STATUSES } from '@src/constants';

class NotificationTypeService {
  private notificationTypeRepository: NotificationTypeRepository;
  constructor(notificationTypeRepository: NotificationTypeRepository = new NotificationTypeRepository()) {
    this.notificationTypeRepository = notificationTypeRepository;
  }
  public async createNotificationType(notificationTypeData: CreateNotificationTypeDto): Promise<INotificationType> {
    return this.notificationTypeRepository.createNotificationType(notificationTypeData);
  }

  public async getNotificationType(): Promise<INotificationType[]> {
    return this.notificationTypeRepository.find({ status: STATUSES.ACTIVE });
  }

  public async getNotificationTypeById(id: string): Promise<INotificationType | null> {
    return this.notificationTypeRepository.findById(id);
  }

  public async updateNotificationType(
    tagId: string,
    updateData: Partial<INotificationType>,
  ): Promise<INotificationType | null> {
    return this.notificationTypeRepository.updateNotificationType(tagId, updateData);
  }

  public async deleteNotificationType(id: string): Promise<INotificationType | null> {
    return this.notificationTypeRepository.updateNotificationType(id, { status: STATUSES.INACTIVE });
  }
}

export default NotificationTypeService;
