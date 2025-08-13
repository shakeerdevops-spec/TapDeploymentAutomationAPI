import { getRequiredMessage } from '@src/utils';

export const WIDGET_VALIDATION_MESSAGES = {
  DASHBOARD_ID: getRequiredMessage('Dashboard id'),
};

export const WIDGET_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Dashboard Widget created successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Widget not found',
};
