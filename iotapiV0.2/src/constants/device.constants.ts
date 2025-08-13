import { getRequiredMessage } from '@src/utils';

export const DEVICE_VALIDATION_MESSAGES = {
  NAME: getRequiredMessage('Name'),
  IP_ADDRESS: getRequiredMessage('Device ip Address'),
  PORT: getRequiredMessage('Port'),
};

export const DEVICE_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Device created successfully',
  UPDATE_SUCCESS: 'Device updated successfully',
  DELETE_SUCCESS: 'Device deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Device not found',
};
