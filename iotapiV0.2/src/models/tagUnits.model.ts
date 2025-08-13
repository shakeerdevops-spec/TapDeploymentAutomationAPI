import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { ObjectId } from 'mongodb';
import { TagUnits } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface ITagUnitsDocument extends TagUnits, Document {
  _id: ObjectId;
}

const TagUnitsSchema = new Schema<ITagUnitsDocument>(
  {
    name: {
      type: String,
      required: true,
    },
    units: {
      type: String,
      required: true,
    },
    status: {
      type: Schema.Types.String,
      default: STATUSES.ACTIVE,
      enum: STATUS_TYPE_ENUM,
    },
  },
  {
    timestamps: true,
  },
);

TagUnitsSchema.plugin(toJSON);

const TagUnitsModel = mongoose.model<ITagUnitsDocument>('TagUnits', TagUnitsSchema);
export default TagUnitsModel;
