import { DEVICE_STATUSES, STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IDevice } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IDeviceDocument extends IDevice, Document {}

const deviceSchema = new Schema<IDeviceDocument>(
  {
    name: {
      type: String,
      required: true,
    },
    clientId: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
      required: true,
    },
    isConnected: {
      type: Boolean,
      required: true,
      default: DEVICE_STATUSES.NOT_CONNECTED,
    },
    ipAddress: {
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

deviceSchema.plugin(toJSON);

deviceSchema.index({ clientId: 1, ipAddress: 1 }, { unique: true });

const DeviceModel = mongoose.model<IDeviceDocument>('Device', deviceSchema);
export default DeviceModel;
