import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IRegisterType } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IRegisterTypeDocument extends IRegisterType, Document {}

const registerTypeSchema = new Schema<IRegisterTypeDocument>(
  {
    name: {
      type: String,
      required: true,
    },
    readCode: {
      type: String,
      required: true,
    },
    writeCode: {
      type: String,
      required: false,
    },
    fromAddress: {
      type: Number,
      required: true,
    },
    toAddress: {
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

registerTypeSchema.plugin(toJSON);

const RegisterTypeModel = mongoose.model<IRegisterTypeDocument>('RegisterType', registerTypeSchema);
export default RegisterTypeModel;
