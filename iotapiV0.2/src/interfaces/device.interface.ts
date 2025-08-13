import { ObjectId } from 'mongodb';

export interface IDevice {
  clientId: ObjectId;
  isConnected: boolean;
  name: string;
  ipAddress: string;
  status: string;
}
