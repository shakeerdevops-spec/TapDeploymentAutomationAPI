import { getRequiredMessage } from '@src/utils';

export const TAG_TYPE_VALIDATION_MESSAGES = {
  DESCRIPTION: getRequiredMessage('Description'),
  FUNCTION_CODE: getRequiredMessage('Function code'),
  FROM: getRequiredMessage('From address'),
  TO: getRequiredMessage('To address'),
};

export const TAG_TYPE_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'RegisterType created successfully',
  UPDATE_SUCCESS: 'RegisterType updated successfully',
  DELETE_SUCCESS: 'RegisterType deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'RegisterType not found',
};
