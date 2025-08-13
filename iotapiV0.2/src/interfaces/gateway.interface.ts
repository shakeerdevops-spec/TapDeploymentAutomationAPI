import { ObjectId } from 'mongodb';

export interface IGateway {
  clientId: ObjectId;
  name: string;
  gatewayKey: string;
  status: string;
  isConfigured: boolean;
  isActive: boolean;
}
