import mongoose, { Document, Schema } from 'mongoose';

import { ILog } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface ILogDocument extends ILog, Document {}

const logSchema = new Schema<ILogDocument>(
  {
    clientId: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
    },
    module: {
      type: String,
      required: true,
    },
    action: {
      type: String,
      required: true,
    },
    actionBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

logSchema.plugin(toJSON);

const LogModel = mongoose.model<ILogDocument>('Log', logSchema);
export default LogModel;
