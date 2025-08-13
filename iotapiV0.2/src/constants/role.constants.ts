import { getRequiredMessage } from '@src/utils';

export const ROLE_VALIDATION_MESSAGES = {
  NAME: getRequiredMessage('Name'),
};

export const ROLE_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Role created successfully',
  UPDATE_SUCCESS: 'Role updated successfully',
  DELETE_SUCCESS: 'Role deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Role not found',
};
