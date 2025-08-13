import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IReportConfig } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IReportConfigDocument extends IReportConfig, Document {}

const reportsConfigSchema = new Schema<IReportConfigDocument>(
  {
    clientId: {
      type: Schema.Types.ObjectId,
      ref: 'clients',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    tags: [
      {
        type: Schema.Types.ObjectId,
        ref: 'tags',
        required: true,
      },
    ],
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
    },
    interval: {
      type: Number, // minutes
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

reportsConfigSchema.plugin(toJSON);
const ReportsConfigModel = mongoose.model<IReportConfigDocument>('ReportsConfig', reportsConfigSchema);
export default ReportsConfigModel;
