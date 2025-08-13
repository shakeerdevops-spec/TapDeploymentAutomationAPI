import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IMachine } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IMachineDocument extends IMachine, Document {}

const machineSchema = new Schema<IMachineDocument>(
  {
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
machineSchema.index({ name: 1 }, { unique: true });

machineSchema.plugin(toJSON);
const MachineModel = mongoose.model<IMachineDocument>('Machine', machineSchema);
export default MachineModel;
