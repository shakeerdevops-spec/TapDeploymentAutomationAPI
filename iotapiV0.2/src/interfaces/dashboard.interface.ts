import { ObjectId } from '@src/models';

export interface IDashboard {
  clientId?: ObjectId;
  title: string;
  status: string;
}
