import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IGateway } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IGatewayDocument extends IGateway, Document {}

const gatewaySchema = new Schema<IGatewayDocument>(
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
    gatewayKey: {
      type: String,
      required: true,
      unique: true,
    },
    isConfigured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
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

gatewaySchema.plugin(toJSON);

const GatewayModel = mongoose.model<IGatewayDocument>('Gateway', gatewaySchema);
export default GatewayModel;
