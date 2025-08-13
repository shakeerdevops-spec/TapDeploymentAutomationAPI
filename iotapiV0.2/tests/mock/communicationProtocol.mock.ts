import { STATUSES } from '../../src/constants';

const CREATE_COMMUNICATION_PROTOCOL_DATA = {
  protocolName: 'IOT',
  port: true,
  ipAddress: true,
  registerNumber: true,
  unitId: true,
  baudRate: true,
};

const CREATE_COMMUNICATION_PROTOCOL_REQ = {
  body: CREATE_COMMUNICATION_PROTOCOL_DATA,
};

const GET_COMMUNICATION_PROTOCOL_RESPONSE = [
  {
    id: '1',
    protocolName: 'IOT',
    port: true,
    ipAddress: true,
    registerNumber: true,
    unitId: true,
    baudRate: true,
  },
];

const GET_COMMUNICATION_PROTOCOL_DETAILS_REQ = {
  params: { id: '1' },
};

const GET_COMMUNICATION_PROTOCOL_DETAILS_RESP = { id: '1', protocolName: 'IOT', status: STATUSES.ACTIVE };

const UPDATE_COMMUNICATION_PROTOCOL_DATA = { protocolName: 'IOT', status: STATUSES.ACTIVE };

const UPDATE_COMMUNICATION_PROTOCOL_REQ_DATA = {
  params: { id: '1' },
  body: UPDATE_COMMUNICATION_PROTOCOL_DATA,
};

const DELETE_COMMUNICATION_PROTOCOL_REQ_DATA = {
  params: { id: '1' },
};

const PROTOCOL_ID = '1';
export {
  CREATE_COMMUNICATION_PROTOCOL_REQ,
  CREATE_COMMUNICATION_PROTOCOL_DATA,
  GET_COMMUNICATION_PROTOCOL_RESPONSE,
  GET_COMMUNICATION_PROTOCOL_DETAILS_REQ,
  GET_COMMUNICATION_PROTOCOL_DETAILS_RESP,
  UPDATE_COMMUNICATION_PROTOCOL_REQ_DATA,
  DELETE_COMMUNICATION_PROTOCOL_REQ_DATA,
  PROTOCOL_ID,
  UPDATE_COMMUNICATION_PROTOCOL_DATA,
};
