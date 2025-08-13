import { ObjectId } from '@src/models';

export interface IPolicy {
  title: string;
  description: string;
  value: any;
  clientId: ObjectId;
  categoryId: ObjectId;
  code: string;
  status: string;
}
