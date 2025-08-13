import { ObjectId } from '@src/models';

export interface IUserGroups {
  clientId?: ObjectId;
  users?: ObjectId[];
  name: string;
  status: string;
}
