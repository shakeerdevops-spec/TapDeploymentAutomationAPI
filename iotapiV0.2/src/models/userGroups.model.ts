import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IUserGroups } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IUserGroupsDocument extends IUserGroups, Document {}

const userGroupsSchema = new Schema<IUserGroupsDocument>(
  {
    clientId: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
      required: true,
    },
    users: {
      type: [Schema.Types.ObjectId],
      ref: 'Users',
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
userGroupsSchema.index({ clientId: 1, name: 1 }, { unique: true });

userGroupsSchema.plugin(toJSON);
const UserGroupsModel = mongoose.model<IUserGroupsDocument>('UserGroups', userGroupsSchema);
export default UserGroupsModel;
