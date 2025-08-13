import { getRequiredMessage } from '@src/utils';

export const PERMISSION_VALIDATION_MESSAGES = {
  NAME: getRequiredMessage('Permission name'),
};
export const PERMISSION_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Permission created successfully',
  UPDATE_SUCCESS: 'Permission updated successfully',
  DELETE_SUCCESS: 'Permission deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Permission not found',
};
