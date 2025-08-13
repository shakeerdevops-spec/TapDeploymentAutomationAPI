import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IRole } from '@src/interfaces/role.interface';
import { toJSON } from '@src/common/plugins';

export interface IRoleDocument extends IRole, Document {}

const roleSchema = new Schema<IRoleDocument>(
  {
    name: {
      type: String,
      required: true,
    },
    clientId: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
    },
    isSuperAdmin: {
      type: Boolean,
      required: false,
      default: false,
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

roleSchema.plugin(toJSON);

roleSchema.index({ clientId: 1, name: 1 }, { unique: true });

const RoleModel = mongoose.model<IRoleDocument>('Role', roleSchema);
export default RoleModel;
