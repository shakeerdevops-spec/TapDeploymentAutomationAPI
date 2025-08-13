import { getRequiredMessage } from '@src/utils';

export const TAG_DATA_TYPES_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Tag data type created successfully',
  UPDATE_SUCCESS: 'Tag data type updated successfully',
  DELETE_SUCCESS: 'Tag data type  deactivated successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Tag data type not found',
};
export const TAG_DATA_TYPES_VALIDATION_MESSAGES = {
  NAME: getRequiredMessage('name'),
  REGISTER_COUNT: getRequiredMessage('Register count'),
};
