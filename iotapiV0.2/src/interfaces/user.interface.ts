import { ObjectId } from '@src/models';

export interface IUser {
  clientId?: ObjectId;
  fullName: string;
  mobileNumber: string;
  whatsappNumber?: string;
  userId: string;
  email: string;
  password?: string;
  roleId: ObjectId;
  groups?: ObjectId[];
  status: string;
  isFirstTimeLogin: boolean;
  incorrectPasswordAttempts?: number;
}

export interface IJwt {
  clientId?: ObjectId;
  fullName: string;
  mobileNumber: string;
  whatsappNumber?: string;
  userId: string;
  groups?: ObjectId[];
  email: string;
  roleId: ObjectId;
  status: string;
  isFirstTimeLogin: boolean;
}

export interface IUserWithId extends IUser {
  id: string;
}
