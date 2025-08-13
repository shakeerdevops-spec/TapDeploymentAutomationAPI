import { getRequiredMessage } from '@src/utils';

export const USER_GROUPS_VALIDATION_MESSAGES = {
  CLIENT_ID: getRequiredMessage('Client id'),
  NAME: getRequiredMessage('Name'),
  USER: getRequiredMessage('Users'),
};

export const USER_GROUPS_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'User group created successfully',
  UPDATE_SUCCESS: 'User group updated successfully',
  DELETE_SUCCESS: 'User group deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'User group not found',
};
