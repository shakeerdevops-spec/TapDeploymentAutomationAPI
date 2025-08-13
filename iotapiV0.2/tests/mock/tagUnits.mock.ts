import { STATUSES } from '../../src/constants';

const CREATE_TAG_UNITS_DATA = {
  name: 'testing',
  units: 'testing2',
};

const CREATE_TAG_UNITS_REQ = {
  body: CREATE_TAG_UNITS_DATA,
};

const GET_TAG_UNITS_RESPONSE = [
  {
    id: '1',
    name: 'testing',
    units: 'testing2',
  },
];

const GET_TAG_UNITS_DETAILS_REQ = {
  params: { id: '1' },
};

const GET_TAG_UNITS_DETAILS_RESP = { id: '1', name: 'testing', status: STATUSES.ACTIVE };

const UPDATE_TAG_UNITS_DATA = { name: 'testing', status: STATUSES.ACTIVE };

const UPDATE_TAG_UNITS_REQ_DATA = {
  params: { id: '1' },
  body: UPDATE_TAG_UNITS_DATA,
};

const DELETE_TAG_UNITS_REQ_DATA = {
  params: { id: '1' },
};

const TAG_UNITS_ID = '1';
export {
  CREATE_TAG_UNITS_REQ,
  CREATE_TAG_UNITS_DATA,
  GET_TAG_UNITS_RESPONSE,
  GET_TAG_UNITS_DETAILS_REQ,
  GET_TAG_UNITS_DETAILS_RESP,
  UPDATE_TAG_UNITS_REQ_DATA,
  DELETE_TAG_UNITS_REQ_DATA,
  TAG_UNITS_ID,
  UPDATE_TAG_UNITS_DATA,
};
