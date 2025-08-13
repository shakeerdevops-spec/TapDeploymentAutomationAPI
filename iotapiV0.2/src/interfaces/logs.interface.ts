import { ObjectId } from 'mongodb';

export interface ILog {
  clientId?: ObjectId;
  module: string;
  action: string;
  description: string;
  actionBy?: ObjectId;
  createdAt: Date;
}
