import { getRequiredMessage } from '@src/utils';

export const USER_VALIDATION_MESSAGES = {
  FULL_NAME: getRequiredMessage('Full Name'),
  MOBILE_NUMBER: getRequiredMessage('Mobile number'),
  EMAIL: getRequiredMessage('Email'),
  ROLE: getRequiredMessage('Role'),
  WHATSAPP_NUMBER: getRequiredMessage('Whatsapp number'),
  USER_ID: getRequiredMessage('UserId'),
};

export const USER_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'User created successfully',
  UPDATE_SUCCESS: 'User updated successfully',
  DELETE_SUCCESS: 'User deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'User not found',
};
