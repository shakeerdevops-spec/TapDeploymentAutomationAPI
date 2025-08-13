import { getRequiredMessage } from '@src/utils';

export const NOTIFICATION_TYPE_VALIDATION_MESSAGES = {
  NOTIFICATION_TYPE: getRequiredMessage('Notification type'),
};
export const NOTIFICATION_TYPE_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Notification type created successfully',
  UPDATE_SUCCESS: 'Notification type updated successfully',
  DELETE_SUCCESS: 'Notification type deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Notification type not found',
};
