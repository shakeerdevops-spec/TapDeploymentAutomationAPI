import { STATUSES } from '../../src/constants';

const CREATE_TAG_DATA = {
  dataTypeId: '66e019894f7cf4f9724b83c9',
  deviceId: '66d69daadc6c6d4e6409b317',
  tagType: 'read',
  tagAddress: 1,
  highValue: 1,
  lowValue: 2,
};

const CREATE_TAG_REQ = {
  body: CREATE_TAG_DATA,
};

const GET_TAG_RESPONSE = [
  {
    id: '1',
    dataTypeId: '66e019894f7cf4f9724b83c9',
    deviceId: '66d69daadc6c6d4e6409b317',
    tagType: 'read',
    tagAddress: '1',
    highValue: '1',
    lowValue: '2',
  },
];

const GET_TAG_DETAILS_REQ = {
  params: { id: '1' },
};

const GET_TAG_DETAILS_RESP = { id: '1', status: STATUSES.ACTIVE };

const UPDATE_TAG_DATA = { status: STATUSES.ACTIVE };

const UPDATE_TAG_REQ_DATA = {
  params: { id: '1' },
  body: UPDATE_TAG_DATA,
};

const DELETE_TAG_REQ_DATA = {
  params: { id: '1' },
};

const TAG_ID = '1';
export {
  CREATE_TAG_REQ,
  CREATE_TAG_DATA,
  GET_TAG_RESPONSE,
  GET_TAG_DETAILS_REQ,
  GET_TAG_DETAILS_RESP,
  UPDATE_TAG_REQ_DATA,
  DELETE_TAG_REQ_DATA,
  TAG_ID,
  UPDATE_TAG_DATA,
};
