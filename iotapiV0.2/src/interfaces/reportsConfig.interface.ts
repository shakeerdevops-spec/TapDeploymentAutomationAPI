import { ObjectId } from 'mongodb';

export interface IReportConfig {
  clientId: ObjectId;
  name: string;
  tags: ObjectId[];
  startTime: Date;
  endTime: Date;
  interval: number;
  status: string;
}

export interface IReportConfigTags {
  tags: { id: string; name: string }[];
  startTime: string;
  endTime: string;
  interval: number;
}
