import { PROJECT_NAME } from '@src/config';

const TOPICS = {
  COMMON_CONFIG: `${PROJECT_NAME}/common/configure`,
  CONFIGURE_STATUS: 'configStatus',
  COMMON_MASTER_DATA: 'common/masterData',
  GATEWAY_MANAGEMENT: `${PROJECT_NAME}/common/gatewayManagement`,
  DEVICE_MANAGEMENT: 'deviceManagement',
  TAG_MANAGEMENT: 'tagManagement',
  PROTOCOL_MANAGEMENT: 'communicationProtocolManagement',
  CONNECTION_MANAGEMENT: 'connectionManagement',
  GATEWAY_STATUS: 'gatewayStatus',
  DEVICE_STATUS: 'deviceConnectionStatus',
  TEST_CONNECTION: 'testConnection',
  READ_DATA: 'read-data',
  WRITE_DATA: 'write-data',
  CLIENT_CONNECTION_STATUS: `${PROJECT_NAME}/mqtt/client-connection-status`,
};

const CRUD_OPERATIONS = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
};

export { TOPICS, CRUD_OPERATIONS };
