import { getRequiredMessage } from '@src/utils';

export const COMMUNICATION_PROTOCOL_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Communication protocol created successfully',
  UPDATE_SUCCESS: 'Communication protocol updated successfully',
  DELETE_SUCCESS: 'Communication protocol  deactivated successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Communication protocol not found',
};
export const VALIDATION_MESSAGES = {
  NAME_REQUIRED: getRequiredMessage('Protocol name'),
  PORT: getRequiredMessage('Port'),
  IP_ADDRESS: getRequiredMessage('IP address'),
  REGISTER_NUMBER: getRequiredMessage('Register number'),
  UNIT_ID: getRequiredMessage('Unit id'),
  BAUD_RATE: getRequiredMessage('Baud rate'),
};
