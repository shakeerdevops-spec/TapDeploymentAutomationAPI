import { ObjectId } from '@src/models';

export interface ITagGroups {
  clientId?: ObjectId;
  tags?: ObjectId[];
  name: string;
  status: string;
}
