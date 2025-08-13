import { getRequiredMessage } from '@src/utils';

export const CLIENT_VALIDATION_MESSAGES = {
  CLIENT_NAME: getRequiredMessage('Client Name'),
  CUSTOMER_NAME: getRequiredMessage('Customer Name'),
  MOBILE_NUMBER: getRequiredMessage('Mobile number'),
  WHATSAPP_NUMBER: getRequiredMessage('Whatsapp number'),
  EMAIL: getRequiredMessage('Email'),
  WEBSITE: getRequiredMessage('Website'),
  ADDRESS: getRequiredMessage('Address'),
};

export const CLIENT_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Client created successfully',
  UPDATE_SUCCESS: 'Client updated successfully',
  DELETE_SUCCESS: 'Client deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Client not found',
};
