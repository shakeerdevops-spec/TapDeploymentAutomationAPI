import { ObjectId } from '@src/models';

export interface IRole {
  name: string;
  status: string;
  clientId?: ObjectId;
  isSuperAdmin?: boolean;
}
