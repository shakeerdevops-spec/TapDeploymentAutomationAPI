import mongoose, { Document, Schema } from 'mongoose';

import { IAlarmHistory } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IAlarmHistoryDocument extends IAlarmHistory, Document {}

const alarmHistorySchema = new Schema<IAlarmHistoryDocument>(
  {
    tagAddress: {
      type: Number,
      required: true,
      index: true,
    },
    minimumValue: {
      type: Number,
      required: true,
    },
    maximumValue: {
      type: Number,
      required: true,
    },
    value: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

alarmHistorySchema.plugin(toJSON);

alarmHistorySchema.index({
  createdAt: 1,
  tagAddress: 1,
});

const AlarmHistoryModel = mongoose.model<IAlarmHistoryDocument>('AlarmHistory', alarmHistorySchema);
export default AlarmHistoryModel;
