import { NOTIFICATION_TYPES, getAlertMessage, getEmailSubject } from '@src/constants';

import AlarmHistoryService from '@src/services/alarmHistory.service';
import AlarmManagementService from '@src/services/alarmManagement.service';
import { AlertEmailTemplateWithoutImages } from '@src/templates/demoEmailTemplates/alertEmailTemplate';
import { COMPANY_NAME } from '@src/config';
import DateFormatter from '@src/common/DateFormatter';
import { InsertTagValueDto } from '@src/validators';
import Logger from '@src/common/logger/logger';
import NotificationService from '@src/services/notification.service';
import TagHistoryService from '@src/services/tagHistory.service';
import clickHouseClient from '@src/clickhouse';
import { tagHistorySchema } from '@src/clickhouse/schemas/tagHistory';

export default class TagUtilities {
  private tagHistoryService: TagHistoryService;
  private alarmManagementService: AlarmManagementService;
  private alarmHistoryService: AlarmHistoryService;

  constructor(
    tagHistoryService: TagHistoryService = new TagHistoryService(),
    alarmManagementService: AlarmManagementService = new AlarmManagementService(),
    alarmHistoryService: AlarmHistoryService = new AlarmHistoryService(),
  ) {
    this.tagHistoryService = tagHistoryService;
    this.alarmManagementService = alarmManagementService;
    this.alarmHistoryService = alarmHistoryService;
  }

  public handleMQTTData(data: InsertTagValueDto[]) {
    try {
      this.tagHistoryService.bulkInsert(data);
      data.map((tag) => {
        this.validateTagValue(tag);
      });
      clickHouseClient.insertData(tagHistorySchema.tableName, data);
    } catch (error) {
      Logger.error('Error handling MQTT data:', error);
    }
  }

  private async validateTagValue(tagData: InsertTagValueDto) {
    if (tagData.value > tagData.high || tagData.value < tagData.low) {
      const recipientsList = await this.alarmManagementService.getAlarmRecipientsList({});
      this.sendAlarm(recipientsList, tagData);
      this.saveAlarm(tagData);
    }
  }
  private sendAlarm(recipientsList: any[], tagData: InsertTagValueDto) {
    if (recipientsList?.length > 0) {
      const companyName = COMPANY_NAME || 'Your Company Name';
      const alertType = tagData.value > tagData.high ? 'High' : 'Low';
      const threshold = tagData.value > tagData.high ? tagData.high.toString() : tagData.low.toString();
      const formattedDateTime = DateFormatter.convertUtcToIst(tagData.createdAt);
      recipientsList.forEach((type) => {
        switch (type.notificationTypeName) {
          case NOTIFICATION_TYPES.EMAIL: {
            const emailBody = AlertEmailTemplateWithoutImages(
              'user',
              tagData.tagName,
              alertType,
              threshold,
              formattedDateTime,
              companyName,
            );
            NotificationService.sendEmail(
              type.data,
              getEmailSubject(tagData.tagName, tagData.value, tagData.high),
              emailBody,
              type.data,
            );
            break;
          }
          case NOTIFICATION_TYPES.SMS: {
            NotificationService.sendTextMessage(
              type.data,
              getAlertMessage(tagData.tagName, tagData.value, tagData.low, tagData.high, formattedDateTime),
            );
            break;
          }
          case NOTIFICATION_TYPES.WHATSAPP: {
            NotificationService.sendWhatsApp(
              type.data,
              getAlertMessage(tagData.tagName, tagData.value, tagData.low, tagData.high, formattedDateTime),
            );
            break;
          }
        }
      });
    }
  }
  private saveAlarm(tagData: InsertTagValueDto) {
    const alarmStatus = this.getAlarmStatus(tagData);
    const tagName = tagData.tagName || 'Unknown Tag';
    this.alarmHistoryService.createAlarmHistory({
      tagAddress: tagData.tagAddress,
      minimumValue: tagData.low,
      maximumValue: tagData.high,
      value: tagData.value,
      description: `${tagName} ${alarmStatus}`,
    });
  }
  private getAlarmStatus(tagData: InsertTagValueDto): string {
    if (tagData.value < tagData.low) {
      return 'Low';
    } else if (tagData.value > tagData.high) {
      return 'High';
    } else {
      return 'Normal';
    }
  }
}
