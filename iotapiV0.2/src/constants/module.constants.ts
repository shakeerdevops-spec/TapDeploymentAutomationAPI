import { getRequiredMessage } from '@src/utils';

export const MODULE_VALIDATION_MESSAGES = {
  NAME: getRequiredMessage('Module name'),
  PATH: getRequiredMessage('Link'),
  POSITION: getRequiredMessage('Position'),
};

export const MODULE_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Module created successfully',
  UPDATE_SUCCESS: 'Module updated successfully',
  DELETE_SUCCESS: 'Module deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Module not found',
};
