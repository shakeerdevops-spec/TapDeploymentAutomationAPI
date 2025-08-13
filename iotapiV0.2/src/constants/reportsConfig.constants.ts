import { getRequiredMessage } from '@src/utils';

export const REPORTS_CONFIG_VALIDATION_MESSAGES = {
  START_TIME: getRequiredMessage('StartTime'),
  CLIENT_ID: getRequiredMessage('ClientId'),
  INTERVAL: getRequiredMessage('Interval'),
  NAME: getRequiredMessage('Name'),
  TAGS: getRequiredMessage('Tags'),
};

export const REPORTS_CONFIG_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Reports configuration created successfully',
  UPDATE_SUCCESS: 'Reports configuration updated successfully',
  DELETE_SUCCESS: 'Reports configuration deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Reports configuration not found',
};
