import { ObjectId } from '@src/models';

export interface ITagHistory {
  tagId: ObjectId;
  deviceId: ObjectId;
  clientId: ObjectId;
  tagName: string;
  tagAddress: number;
  value: number;
}

export interface IChartData {
  address: string;
  average: number;
  date: string;
}

export interface IReport {
  Level: number;
  Speed: number;
  Vibration: number;
  Temperature: number;
  date: string;
}

export interface IReportsSummary {
  name?: string;
  min?: number;
  max?: number;
  average?: number;
}

export interface IReportsDetails {
  data: IReport[];
  totalRecordsLength: number;
  currentRecordsLength: number;
  reportsSummary: IReportsSummary[];
  tableColumns?: string[];
}
