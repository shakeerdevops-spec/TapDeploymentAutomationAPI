import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { ITag } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface ITagDocument extends ITag, Document {}

const tagSchema = new Schema<ITagDocument>(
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
    machineId: {
      type: Schema.Types.ObjectId,
      ref: 'Machine',
      required: true,
    },
    groups: {
      type: [Schema.Types.ObjectId],
      ref: 'TagGroups',
      default: [],
    },
    dataTypeId: {
      type: Schema.Types.ObjectId,
      ref: 'tagDataTypes',
      required: true,
    },
    deviceId: {
      type: Schema.Types.ObjectId,
      ref: 'Device',
      required: true,
    },
    registerTypeId: {
      type: Schema.Types.ObjectId,
      ref: 'RegisterType',
      required: true,
    },
    tagType: {
      type: String,
      required: true,
    },
    tagAddress: {
      type: Number,
      required: true,
    },
    highValue: {
      type: Number,
      required: true,
    },
    lowValue: {
      type: Number,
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
tagSchema.index({ deviceId: 1, tagAddress: 1 }, { unique: true });
tagSchema.plugin(toJSON);

const TagModel = mongoose.model<ITagDocument>('Tag', tagSchema);
export default TagModel;
