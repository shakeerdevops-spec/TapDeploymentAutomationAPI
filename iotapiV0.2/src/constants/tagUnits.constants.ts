import { getRequiredMessage } from '@src/utils';

export const TAG_UNITS_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Tag units created successfully',
  UPDATE_SUCCESS: 'Tag units updated successfully',
  DELETE_SUCCESS: 'Tag units deactivated successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Tag units not found',
};
export const TAG_UNITS_VALIDATION_MESSAGES = {
  NAME_REQUIRED: getRequiredMessage('Tag name'),
  UNITS_REQUIRED: getRequiredMessage('Tag units'),
};
