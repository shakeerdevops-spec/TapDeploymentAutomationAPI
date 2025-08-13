import { ObjectId } from '@src/models';

export interface IAlarmManagement {
  notificationTypeId: ObjectId;
  value: string;
  status: string;
}
export interface IAlarmRecipients {
  data: string[];
  notificationTypeId: ObjectId;
  notificationTypeName: string;
}
