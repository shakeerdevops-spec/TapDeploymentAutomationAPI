import { getRequiredMessage } from '@src/utils';

export const GATEWAY_VALIDATION_MESSAGES = {
  GATEWAY_NAME: getRequiredMessage('Gateway Name'),
  GATEWAY_KEY: 'Invalid Gateway Key',
};

export const GATEWAY_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Gateway created successfully',
  UPDATE_SUCCESS: 'Gateway updated successfully',
  DELETE_SUCCESS: 'Gateway deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Gateway not found',
  CONFIGURE_SUCCESS: 'Gateway configured successfully',
  CONFIGURE_FAILED: 'Gateway configuration Failed',
};
