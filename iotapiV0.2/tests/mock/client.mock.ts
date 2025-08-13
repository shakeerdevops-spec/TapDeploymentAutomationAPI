import { STATUSES } from '../../src/constants';

const CLIENT_ID = '66cc284699ea9914f4e0bfd5';

const CREATE_CLIENT_DATA = {
  clientName: 'John',
  companyName: 'M&M',
  mobileNumber: '7702756446',
  email: 'john@example.com',
  website: 'mnm.com',
  address: 'KPHB',
};

const CREATE_CLIENT_REQ = {
  body: CREATE_CLIENT_DATA,
};

const CREATE_ADMIN_USER_DATA = {
  userName: 'John',
  clientId: CLIENT_ID,
  mobileNumber: '7702756446',
  email: 'john@example.com',
  roleId: '66cc284699ea9914f4e0bfd5',
};

const CREATE_CLIENT_RESP = {
  id: CLIENT_ID,
  ...CREATE_CLIENT_DATA,
  status: STATUSES.ACTIVE,
};
const GET_CLIENTS_RESPONSE = [
  {
    id: '1',
    clientName: 'John',
    companyName: 'M&M',
    mobileNumber: '7702756446',
    email: 'john@example.com',
    website: 'mnm.com',
    address: 'KPHB',
  },
];

const GET_CLIENT_DETAILS_REQ = {
  params: { clientId: CLIENT_ID },
};

const GET_CLIENT_DETAILS_RESP = {
  id: CLIENT_ID,
  clientName: 'John',
  companyName: 'M&M',
  mobileNumber: '7702756446',
  email: 'john@example.com',
  website: 'mnm.com',
  address: 'KPHB',
  status: STATUSES.ACTIVE,
};

const UPDATE_CLIENT_DATA = {
  clientName: 'John',
  companyName: 'M&M',
  mobileNumber: '7702756446',
  email: 'john@example.com',
  website: 'mnm.com',
  address: 'KPHB',
  status: STATUSES.ACTIVE,
};

const UPDATE_CLIENT_REQ_DATA = {
  params: { clientId: CLIENT_ID },
  body: UPDATE_CLIENT_DATA,
};

const DELETE_CLIENT_REQ_DATA = {
  params: { clientId: CLIENT_ID },
};

export {
  CREATE_CLIENT_REQ,
  CREATE_CLIENT_DATA,
  GET_CLIENTS_RESPONSE,
  GET_CLIENT_DETAILS_REQ,
  GET_CLIENT_DETAILS_RESP,
  UPDATE_CLIENT_REQ_DATA,
  DELETE_CLIENT_REQ_DATA,
  CLIENT_ID,
  UPDATE_CLIENT_DATA,
  CREATE_ADMIN_USER_DATA,
  CREATE_CLIENT_RESP,
};
