import { STATUSES } from '../../src/constants';

const GATEWAY_ID = '1';

const CREATE_GATEWAY_DATA = {
  clientId: '66cc284699ea9914f4e0bff5',
  gatewayName: 'RaspberryPi',
  gatewayCode: '1002',
};

const CREATE_GATEWAY_REQ = {
  body: CREATE_GATEWAY_DATA,
};

const GET_GATEWAYS_RESPONSE = [
  {
    id: GATEWAY_ID,
    gatewayName: 'John',
    gatewayCode: '1002',
    clientId: '66c6a213d575290fb2759202',
    status: STATUSES.ACTIVE,
  },
];

const GET_GATEWAY_DETAILS_REQ = {
  params: { gatewayId: GATEWAY_ID },
};

const GET_GATEWAY_DETAILS_RESP = {
  id: GATEWAY_ID,
  gatewayName: 'RaspberryPi',
  gatewayCode: '1002',
  clientId: '66c6a213d575290fb2759202',
  status: STATUSES.ACTIVE,
};

const UPDATE_GATEWAY_DATA = { gatewayName: 'RaspberryPi', status: STATUSES.ACTIVE };

const UPDATE_GATEWAY_REQ_DATA = {
  params: { gatewayId: GATEWAY_ID },
  body: UPDATE_GATEWAY_DATA,
};

const DELETE_GATEWAY_REQ_DATA = {
  params: { gatewayId: GATEWAY_ID },
};

export {
  CREATE_GATEWAY_REQ,
  CREATE_GATEWAY_DATA,
  GET_GATEWAYS_RESPONSE,
  GET_GATEWAY_DETAILS_REQ,
  GET_GATEWAY_DETAILS_RESP,
  UPDATE_GATEWAY_REQ_DATA,
  DELETE_GATEWAY_REQ_DATA,
  GATEWAY_ID,
  UPDATE_GATEWAY_DATA,
};
