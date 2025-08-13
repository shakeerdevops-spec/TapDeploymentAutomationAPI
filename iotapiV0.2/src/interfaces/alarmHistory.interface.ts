export interface IAlarmHistory {
  tagAddress: Number;
  value: Number;
  description: string;
  minimumValue: Number;
  maximumValue: Number;
}

export interface IAlarmHistoryEachDocument {
  startDate: string;
  endDate: string;
  description: string;
  minimumValue: string;
  maximumValue: string;
  duration: string;
}

export interface IAlarmHistoryResp {
  data: IAlarmHistoryEachDocument[];
  totalRecordsLength: number;
  currentRecordsLength: number;
}
