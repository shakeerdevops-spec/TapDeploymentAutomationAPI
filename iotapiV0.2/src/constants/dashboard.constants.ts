import { getRequiredMessage } from '@src/utils';

export const DASHBOARD_VALIDATION_MESSAGES = {
  TITLE: getRequiredMessage('Dashboard title'),
  CLIENT_ID: getRequiredMessage('Client id'),
};

export const DASHBOARD_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Dashboard created successfully',
  UPDATE_SUCCESS: 'Dashboard updated successfully',
  DELETE_SUCCESS: 'Dashboard deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Dashboard not found',
};
