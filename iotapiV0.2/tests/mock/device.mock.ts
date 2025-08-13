import { STATUSES } from '../../src/constants';

const DEVICE_ID = '1';

const CREATE_DEVICE_DATA = {
  gatewayId: '66cc284699ea9914f4e0bff5',
  deviceName: 'PLC',
  ipAddress: '124.153.160.18',
  port: '4000',
};

const CREATE_DEVICE_REQ = {
  body: CREATE_DEVICE_DATA,
};

const GET_DEVICES_REQ = {
  gatewayId: '66cc284699ea9914f4e0bff5',
  status: STATUSES.ACTIVE,
};

const GET_DEVICES_RESPONSE = [
  {
    id: DEVICE_ID,
    deviceName: 'PLC',
    gatewayId: '66c6a213d575290fb2759202',
    ipAddress: '124.153.160.18',
    port: '4000',
    status: STATUSES.ACTIVE,
  },
];

const GET_DEVICE_DETAILS_REQ = {
  params: { deviceId: DEVICE_ID },
};

const GET_DEVICE_DETAILS_RESP = {
  id: DEVICE_ID,
  deviceName: 'PLC',
  gatewayId: '66c6a213d575290fb2759202',
  ipAddress: '124.153.160.18',
  port: '4000',
  status: STATUSES.ACTIVE,
};

const UPDATE_DEVICE_DATA = { deviceName: 'PLC', status: STATUSES.ACTIVE };

const UPDATE_DEVICE_REQ_DATA = {
  params: { deviceId: DEVICE_ID },
  body: UPDATE_DEVICE_DATA,
};

const DELETE_DEVICE_REQ_DATA = {
  params: { deviceId: DEVICE_ID },
};

export {
  CREATE_DEVICE_REQ,
  CREATE_DEVICE_DATA,
  GET_DEVICES_RESPONSE,
  GET_DEVICE_DETAILS_REQ,
  GET_DEVICE_DETAILS_RESP,
  UPDATE_DEVICE_REQ_DATA,
  DELETE_DEVICE_REQ_DATA,
  DEVICE_ID,
  UPDATE_DEVICE_DATA,
  GET_DEVICES_REQ,
};
