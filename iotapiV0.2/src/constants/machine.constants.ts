import { getRequiredMessage } from '@src/utils';

export const MACHINE_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Machine  created successfully',
  UPDATE_SUCCESS: 'Machine updated successfully',
  DELETE_SUCCESS: 'Machine  deactivated successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Machine not found',
};
export const MACHINE_VALIDATION_MESSAGES = {
  NAME: getRequiredMessage('name'),
};
