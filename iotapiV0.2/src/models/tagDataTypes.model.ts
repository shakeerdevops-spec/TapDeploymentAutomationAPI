import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { ITagDataTypes } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface ITagDataTypesDocument extends ITagDataTypes, Document {}

const tagDataTypesSchema = new Schema<ITagDataTypesDocument>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    bitSize: {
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

tagDataTypesSchema.plugin(toJSON);

const TagDataTypesModel = mongoose.model<ITagDataTypesDocument>('TagDataTypes', tagDataTypesSchema);
export default TagDataTypesModel;
