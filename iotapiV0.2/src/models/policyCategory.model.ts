import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IPolicyCategory } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IPolicyCategoryDocument extends IPolicyCategory, Document {}

const policyCategorySchema = new Schema<IPolicyCategoryDocument>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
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

policyCategorySchema.plugin(toJSON);

const PolicyCategoryModel = mongoose.model<IPolicyCategoryDocument>('PolicyCategory', policyCategorySchema);

export default PolicyCategoryModel;
