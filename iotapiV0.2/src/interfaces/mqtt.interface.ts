import { ObjectId } from '@src/models';

interface IMqttMasterData {
  operation: string;
  reqBody: any;
  id?: string;
}

interface ITagData {
  deviceId: ObjectId;
  tagId: ObjectId;
  clientId: ObjectId;
  tagName: string;
  tagAddress: number;
  value: number;
  highValue: number;
  lowValue: number;
  createdAt: Date;
}

interface IDeviceDisconnectedError {
  name: string;
  message: string;
  errno: string;
}

interface ITagReadDataResponse {
  status: string;
  data: ITagData[] | { deviceId: ObjectId };
  error: null | IDeviceDisconnectedError;
}

export { IMqttMasterData, ITagReadDataResponse };
