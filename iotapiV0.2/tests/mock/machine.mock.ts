import { STATUSES } from '../../src/constants';

const CREATE_MACHINE_DATA = {
  name: 'TEST',
};

const CREATE_MACHINE_REQ = {
  body: CREATE_MACHINE_DATA,
};

const GET_MACHINE_RESPONSE = [
  {
    id: '1',
    name: 'TEST',
  },
];

const GET_MACHINE_DETAILS_REQ = {
  params: { id: '1' },
};

const GET_MACHINE_DETAILS_RESP = { id: '1', name: 'TEST', status: STATUSES.ACTIVE };

const UPDATE_MACHINE_DATA = { name: 'TEST', clientId: '1', status: STATUSES.ACTIVE };

const UPDATE_MACHINE_REQ_DATA = {
  params: { id: '1' },
  body: UPDATE_MACHINE_DATA,
};

const DELETE_MACHINE_REQ_DATA = {
  params: { id: '1' },
};

const MACHINE_ID = '1';
export {
  CREATE_MACHINE_DATA,
  CREATE_MACHINE_REQ,
  DELETE_MACHINE_REQ_DATA,
  GET_MACHINE_DETAILS_REQ,
  GET_MACHINE_DETAILS_RESP,
  GET_MACHINE_RESPONSE,
  MACHINE_ID,
  UPDATE_MACHINE_DATA,
  UPDATE_MACHINE_REQ_DATA,
};
