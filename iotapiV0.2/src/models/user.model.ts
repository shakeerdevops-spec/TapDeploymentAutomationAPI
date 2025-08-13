import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { IUser } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IUserDocument extends IUser, Document {}

const userSchema = new Schema<IUserDocument>(
  {
    fullName: {
      type: String,
      required: true,
    },
    clientId: {
      type: Schema.Types.ObjectId,
      ref: 'Client',
    },
    groups: {
      type: [Schema.Types.ObjectId],
      ref: 'Groups',
      default: [],
    },
    mobileNumber: {
      type: String,
      required: true,
      unique: true,
    },
    whatsappNumber: {
      type: String,
      required: true,
      unique: true,
    },
    userId: { type: String, required: true, unique: true },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      select: false, // used by toJSON plugin
    },
    roleId: {
      type: Schema.Types.ObjectId,
      ref: 'Role',
      required: true,
    },
    status: {
      type: String,
      required: true,
      default: STATUSES.ACTIVE,
      enum: STATUS_TYPE_ENUM,
    },
    isFirstTimeLogin: {
      type: Boolean,
      required: true,
      default: true,
    },
    incorrectPasswordAttempts: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

userSchema.plugin(toJSON);

const UserModel = mongoose.model<IUserDocument>('User', userSchema);
export default UserModel;
