import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IRolePermission } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IRolePermissionDocument extends IRolePermission, Document {}

const tagSchema = new Schema<IRolePermissionDocument>(
  {
    roleId: {
      type: Schema.Types.ObjectId,
      ref: 'Role',
      required: true,
    },
    moduleId: {
      type: Schema.Types.ObjectId,
      ref: 'Module',
      required: true,
    },
    permissions: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Permission',
        required: true,
      },
    ],
    parentModule: {
      type: Schema.Types.ObjectId,
      ref: 'Module',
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
tagSchema.index({ roleId: 1, moduleId: 1 }, { unique: true });
tagSchema.plugin(toJSON);

const RolePermissionModel = mongoose.model<IRolePermissionDocument>('RolePermission', tagSchema);
export default RolePermissionModel;
