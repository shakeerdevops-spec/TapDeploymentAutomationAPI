import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { ITagGroups } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface ITagGroupsDocument extends ITagGroups, Document {}

const tagGroupsSchema = new Schema<ITagGroupsDocument>(
  {
    clientId: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
      required: true,
    },
    tags: {
      type: [Schema.Types.ObjectId],
      ref: 'Tags',
      default: [],
    },
    name: {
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
tagGroupsSchema.index({ clientId: 1, name: 1 }, { unique: true });

tagGroupsSchema.plugin(toJSON);
const TagGroupsModel = mongoose.model<ITagGroupsDocument>('TagGroups', tagGroupsSchema);
export default TagGroupsModel;
