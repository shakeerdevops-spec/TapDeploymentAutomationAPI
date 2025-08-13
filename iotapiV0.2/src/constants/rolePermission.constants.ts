import { getRequiredMessage } from '@src/utils';

export const ROLE_PERMISSION_VALIDATION_MESSAGES = {
  roleId: getRequiredMessage('Name'),
};

export const ROLE_PERMISSION_RESPONSE_MESSAGES = {
  UPDATE_SUCCESS: 'Role Permissions assigned successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Role not found',
};
