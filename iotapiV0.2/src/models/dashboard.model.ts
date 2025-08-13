import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IDashboard } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IDashboardDocument extends IDashboard, Document {}

const dashboardSchema = new Schema<IDashboardDocument>(
  {
    clientId: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
      required: true,
    },

    title: {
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
dashboardSchema.index({ clientId: 1, title: 1 }, { unique: true });

dashboardSchema.plugin(toJSON);
const DashboardModel = mongoose.model<IDashboardDocument>('Dashboard', dashboardSchema);
export default DashboardModel;
