import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IPermission } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IPermissionDocument extends IPermission, Document {}
const permissionSchema = new Schema<IPermissionDocument>(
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
permissionSchema.plugin(toJSON);
const PermissionModel = mongoose.model<IPermissionDocument>('Permission', permissionSchema);
export default PermissionModel;
