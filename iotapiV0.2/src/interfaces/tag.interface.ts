import { ObjectId } from 'mongodb';

export interface ITag {
  name: string;
  clientId: ObjectId;
  machineId: ObjectId;
  dataTypeId: ObjectId;
  deviceId: ObjectId;
  registerTypeId: ObjectId;
  tagType: string;
  tagAddress: number;
  highValue: number;
  lowValue: number;
  status: string;
  groups?: ObjectId[];
}
