import { ObjectId } from 'mongodb';

export interface IConnectionManagement {
  gatewayId: ObjectId;
  deviceId: ObjectId;
  communicationProtocolId: ObjectId;
  port: Number;
  ipAddress: string;
  registerNumber: Number;
  unitId: Number;
  baudRate: Number;
  status: string;
  isConnected: boolean;
}

export interface ITestConnection {
  message: string;
  status: boolean;
}
