import { getRequiredMessage } from '@src/utils';

export const TAG_GROUPS_VALIDATION_MESSAGES = {
  CLIENT_ID: getRequiredMessage('Client id'),
  NAME: getRequiredMessage('Name'),
  TAG: getRequiredMessage('Tag'),
};

export const TAG_GROUPS_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Tag group created successfully',
  UPDATE_SUCCESS: 'Tag group updated successfully',
  DELETE_SUCCESS: 'Tag group deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Tag group not found',
};
