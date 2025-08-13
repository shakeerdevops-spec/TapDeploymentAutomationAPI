import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IModule } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IModuleDocument extends IModule, Document {}

const moduleSchema = new Schema<IModuleDocument>(
  {
    name: {
      type: String,
      required: true,
    },
    activeIconUrl: {
      type: String,
    },
    inActiveIconUrl: {
      type: String,
    },
    path: {
      type: String,
      required: true,
    },
    position: {
      type: Number,
      required: true,
    },
    parentModule: {
      type: Schema.Types.ObjectId,
      ref: 'Module',
    },
    permissions: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Permission',
      },
    ],
    isChild: {
      type: Boolean,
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

moduleSchema.plugin(toJSON);

const ModuleModel = mongoose.model<IModuleDocument>('Module', moduleSchema);

export default ModuleModel;
