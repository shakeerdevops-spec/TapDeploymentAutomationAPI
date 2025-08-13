import { STATUSES } from '../../src/constants';

const CREATE_ROLE_DATA = { name: 'Admin' };

const CREATE_ROLE_REQ = {
  body: CREATE_ROLE_DATA,
};

const GET_ROLES_RESPONSE = [{ id: '1', name: 'admin', status: STATUSES.ACTIVE }];

const GET_DETAILS_REQ = {
  params: { roleId: '1' },
};

const GET_DETAILS_RESP = { id: '1', name: 'Admin', status: STATUSES.ACTIVE };

const UPDATE_REQ_DATA = {
  params: { roleId: '1' },
  body: { name: 'Admin', status: STATUSES.ACTIVE },
};

const DELETE_REQ_DATA = {
  params: { roleId: '1' },
};

const ROLE_ID = '1';
export {
  CREATE_ROLE_REQ,
  CREATE_ROLE_DATA,
  GET_ROLES_RESPONSE,
  GET_DETAILS_REQ,
  GET_DETAILS_RESP,
  UPDATE_REQ_DATA,
  DELETE_REQ_DATA,
  ROLE_ID,
};
