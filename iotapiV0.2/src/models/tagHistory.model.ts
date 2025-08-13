import mongoose, { Document, Schema } from 'mongoose';

import { ITagHistory } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface ITagHistoryDocument extends ITagHistory, Document {}

const TagHistorySchema = new Schema<ITagHistoryDocument>(
  {
    tagId: { type: Schema.Types.ObjectId, ref: 'Tag' },
    deviceId: { type: Schema.Types.ObjectId, ref: 'Device' },
    clientId: { type: Schema.Types.ObjectId, ref: 'Client' },
    tagName: {
      type: String,
      required: true,
    },
    tagAddress: {
      type: Number,
      required: true,
    },
    value: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
TagHistorySchema.plugin(toJSON);

TagHistorySchema.index({ createdAt: -1 });

const TagHistoryModel = mongoose.model<ITagHistoryDocument>('TagHistory', TagHistorySchema);

export default TagHistoryModel;
