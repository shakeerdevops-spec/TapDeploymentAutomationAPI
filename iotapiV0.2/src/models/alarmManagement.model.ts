import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IAlarmManagement } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IAlarmManagementDocument extends IAlarmManagement, Document {}

const alarmManagementSchema = new Schema<IAlarmManagementDocument>(
  {
    notificationTypeId: {
      type: Schema.Types.ObjectId,
      ref: 'notificationType',
      required: true,
    },
    value: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
      default: STATUSES.ACTIVE,
      enum: STATUS_TYPE_ENUM,
    },
  },
  {
    timestamps: true,
  },
);
alarmManagementSchema.index({ notificationTypeId: 1, value: 1 }, { unique: true });
alarmManagementSchema.plugin(toJSON);

const AlarmManagementModel = mongoose.model<IAlarmManagementDocument>('AlarmManagement', alarmManagementSchema);
export default AlarmManagementModel;
