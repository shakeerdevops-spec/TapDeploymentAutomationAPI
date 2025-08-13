import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IConnectionManagement } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IConnectionManagementDocument extends IConnectionManagement, Document {}

const connectionManagementSchema = new Schema<IConnectionManagementDocument>(
  {
    deviceId: {
      type: Schema.Types.ObjectId,
      ref: 'Device',
      required: true,
    },
    communicationProtocolId: {
      type: Schema.Types.ObjectId,
      ref: 'CommunicationProtocol',
      required: true,
    },
    gatewayId: {
      type: Schema.Types.ObjectId,
      ref: 'GateWay',
      required: true,
    },
    port: {
      type: Number,
    },
    ipAddress: {
      type: String,
    },
    registerNumber: {
      type: Number,
    },
    unitId: {
      type: Number,
    },
    baudRate: {
      type: Number,
    },
    isConnected: {
      type: Boolean,
      required: true,
      default: false,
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
connectionManagementSchema.index({ deviceId: 1, communicationProtocolId: 1, gatewayId: 1 }, { unique: true });
connectionManagementSchema.plugin(toJSON);

const ConnectionManagementModel = mongoose.model<IConnectionManagementDocument>(
  'ConnectionManagement',
  connectionManagementSchema,
);
export default ConnectionManagementModel;
