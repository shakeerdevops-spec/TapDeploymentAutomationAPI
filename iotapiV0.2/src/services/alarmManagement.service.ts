import { CreateAlarmManagementDto, GetAlarmRecipientsDto, UpdateAlarmManagementDto } from '@src/validators';
import { IAlarmManagement, IAlarmRecipients } from '@src/interfaces';
import { getAlarmRecipientsAggregation, getAlarmRecipientsWithIdsAggregation } from '@src/aggregations';

import { AlarmManagementRepository } from '@src/repositories';
import { STATUSES } from '@src/constants';

class AlarmManagementService {
  private alarmManagementRepository: AlarmManagementRepository;
  constructor(alarmManagementRepository: AlarmManagementRepository = new AlarmManagementRepository()) {
    this.alarmManagementRepository = alarmManagementRepository;
  }
  public async createAlarmManagement(alarmManagementData: CreateAlarmManagementDto): Promise<IAlarmManagement> {
    return this.alarmManagementRepository.createAlarmManagement(alarmManagementData);
  }

  public async getAlarmManagement(): Promise<IAlarmRecipients[]> {
    const aggregation = getAlarmRecipientsWithIdsAggregation();
    return this.alarmManagementRepository.aggregate(aggregation);
  }

  public async getAlarmRecipientsList(req: GetAlarmRecipientsDto): Promise<IAlarmRecipients[]> {
    const condition = getAlarmRecipientsAggregation(req);
    const resp = await this.alarmManagementRepository.aggregate(condition);
    return resp;
  }

  public async getAlarmManagementById(id: string): Promise<IAlarmManagement | null> {
    return this.alarmManagementRepository.findById(id);
  }

  public async updateAlarmManagement(
    alarmManagementId: string,
    updateData: UpdateAlarmManagementDto,
  ): Promise<IAlarmManagement | null> {
    return this.alarmManagementRepository.updateAlarmManagement(alarmManagementId, updateData);
  }

  public async deleteAlarmManagement(id: string): Promise<IAlarmManagement | null> {
    return this.alarmManagementRepository.updateAlarmManagement(id, { status: STATUSES.INACTIVE });
  }
}

export default AlarmManagementService;
