import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { ICommunicationProtocol } from '@src/interfaces';
import { ObjectId } from 'mongodb';
import { toJSON } from '@src/common/plugins';

export interface ICommunicationProtocolDocument extends ICommunicationProtocol, Document {
  _id: ObjectId;
}
const CommunicationProtocolSchema = new Schema<ICommunicationProtocolDocument>(
  {
    name: {
      type: Schema.Types.String,
      required: true,
      unique: true,
    },
    ipAddress: {
      type: Schema.Types.Boolean,
      required: true,
    },
    registerNumber: {
      type: Schema.Types.Boolean,
      required: true,
    },
    unitId: {
      type: Schema.Types.Boolean,
      required: true,
    },
    baudRate: {
      type: Schema.Types.Boolean,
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

CommunicationProtocolSchema.plugin(toJSON);

const CommunicationProtocolModel = mongoose.model<ICommunicationProtocolDocument>(
  'CommunicationProtocol',
  CommunicationProtocolSchema,
);
export default CommunicationProtocolModel;
