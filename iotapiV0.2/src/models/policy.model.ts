import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IPolicy } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IPolicyDocument extends IPolicy, Document {}

const policySchema = new Schema<IPolicyDocument>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    value: {
      type: Schema.Types.Mixed,
      required: true,
    },
    clientId: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
      required: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'PolicyCategory',
      required: true,
    },
    code: {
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

policySchema.plugin(toJSON);

policySchema.index({ clientId: 1, code: 1 }, { unique: true });

const PolicyModel = mongoose.model<IPolicyDocument>('Policy', policySchema);
export default PolicyModel;
