import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IClient } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IClientDocument extends IClient, Document {}

const clientSchema = new Schema<IClientDocument>(
  {
    clientName: {
      type: String,
      required: true,
    },
    companyName: {
      type: String,
      required: true,
    },
    mobileNumber: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    address: {
      type: String,
      required: true,
    },
    website: {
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

clientSchema.plugin(toJSON);

const ClientModel = mongoose.model<IClientDocument>('Client', clientSchema);
export default ClientModel;
