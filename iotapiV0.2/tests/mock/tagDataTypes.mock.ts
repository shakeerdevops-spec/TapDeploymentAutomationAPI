import { STATUSES } from '../../src/constants';

const CREATE_TAG_DATA_TYPES_DATA = {
  name: 'IOT',
  bitSize: 4,
};

const CREATE_TAG_DATA_TYPES_REQ = {
  body: CREATE_TAG_DATA_TYPES_DATA,
};

const GET_TAG_DATA_TYPES_RESPONSE = [
  {
    id: '1',
    name: 'IOT',
    bitSize: 4,
  },
];

const GET_TAG_DATA_TYPES_DETAILS_REQ = {
  params: { id: '1' },
};

const GET_TAG_DATA_TYPES_DETAILS_RESP = { id: '1', name: 'IOT', bitSize: 4, status: STATUSES.ACTIVE };

const UPDATE_TAG_DATA_TYPES_DATA = { name: 'IOT', bitSize: 4, status: STATUSES.ACTIVE };

const UPDATE_TAG_DATA_TYPES_REQ_DATA = {
  params: { id: '1' },
  body: UPDATE_TAG_DATA_TYPES_DATA,
};

const DELETE_TAG_DATA_TYPES_REQ_DATA = {
  params: { id: '1' },
};

const TAG_DATA_TYPES_ID = '1';
export {
  CREATE_TAG_DATA_TYPES_REQ,
  CREATE_TAG_DATA_TYPES_DATA,
  GET_TAG_DATA_TYPES_RESPONSE,
  GET_TAG_DATA_TYPES_DETAILS_REQ,
  GET_TAG_DATA_TYPES_DETAILS_RESP,
  UPDATE_TAG_DATA_TYPES_REQ_DATA,
  DELETE_TAG_DATA_TYPES_REQ_DATA,
  TAG_DATA_TYPES_ID,
  UPDATE_TAG_DATA_TYPES_DATA,
};
