import { STATUSES } from '../../src/constants';

const CREATE_USER_DATA = {
  clientId: '66cc284699ea9914f4e0bff5',
  userName: 'John',
  mobileNumber: '7702756446',
  email: 'john@example.com',
  roleId: '66cc284699ea9914f4e0bff5',
};

const CREATE_USER_REQ = {
  body: CREATE_USER_DATA,
};

const GET_USERS_RESPONSE = [
  {
    id: '1',
    userName: 'John',
    mobileNumber: '7702756446',
    email: 'john@example.com',
    roleId: '66c6a213d575290fb2759202',
    status: STATUSES.ACTIVE,
  },
];

const GET_USER_DETAILS_REQ = {
  params: { userId: '66cc284699ea9914f4e0bff5' },
};

const GET_USER_DETAILS_RESP = {
  id: '66cc284699ea9914f4e0bff5',
  userName: 'John',
  mobileNumber: '7702756446',
  email: 'john@example.com',
  roleId: '66c6a213d575290fb2759202',
  status: STATUSES.ACTIVE,
};

const UPDATE_USER_DATA = { userName: 'Admin', status: STATUSES.ACTIVE };

const UPDATE_USER_REQ_DATA = {
  params: { userId: '66cc284699ea9914f4e0bff5' },
  body: UPDATE_USER_DATA,
};

const DELETE_USER_REQ_DATA = {
  params: { userId: '66cc284699ea9914f4e0bff5' },
};

const USER_ID = '66cc284699ea9914f4e0bff5';

const USER = {
  id: '1',
  userName: 'John',
  mobileNumber: '7702756446',
  email: 'john@example.com',
  clientId: '66c6a213d575290fb2759202',
  roleId: '66c6a213d575290fb2759202',
  status: STATUSES.ACTIVE,
};

export {
  CREATE_USER_REQ,
  CREATE_USER_DATA,
  GET_USERS_RESPONSE,
  GET_USER_DETAILS_REQ,
  GET_USER_DETAILS_RESP,
  UPDATE_USER_REQ_DATA,
  DELETE_USER_REQ_DATA,
  USER_ID,
  UPDATE_USER_DATA,
  USER,
};
