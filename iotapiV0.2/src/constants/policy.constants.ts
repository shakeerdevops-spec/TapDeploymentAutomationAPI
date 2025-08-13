import { getRequiredMessage } from '@src/utils';

export const POLICY_VALIDATION_MESSAGES = {
  TITLE: getRequiredMessage('Title'),
  DESCRIPTION: getRequiredMessage('Description'),
  VALUE: getRequiredMessage('Value'),
  CLIENT_ID: getRequiredMessage('Client ID'),
  CATEGORY_ID: getRequiredMessage('Category ID'),
  CODE: getRequiredMessage('Code'),
};

export const POLICY_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Policy created successfully',
  UPDATE_SUCCESS: 'Policy updated successfully',
  DELETE_SUCCESS: 'Policy deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Policy not found',
};

export const POLICY_CODES = {
  FAIL_LOGIN_ATTEMPTS: 'FAIL_LOGIN_ATTEMPTS',
  PASSWORD_EXPIRATION: 'PASSWORD_EXPIRATION',
  PASSPHRASES: 'PASSPHRASES',
};
