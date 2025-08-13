import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { INotificationType } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface INotificationTypeDocument extends INotificationType, Document {}

const notificationTypeSchema = new Schema<INotificationTypeDocument>(
  {
    notificationType: {
      type: String,
      required: true,
      unique: true,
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

notificationTypeSchema.plugin(toJSON);

const NotificationTypeModel = mongoose.model<INotificationTypeDocument>('NotificationType', notificationTypeSchema);
export default NotificationTypeModel;
