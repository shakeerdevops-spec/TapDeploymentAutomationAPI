import { getRequiredMessage } from '@src/utils';

export const ALARM_MANAGEMENT_VALIDATION_MESSAGES = {
  NOTIFICATION_TYPE_ID: getRequiredMessage('Notification Type type id'),
  VALUE: getRequiredMessage('Value'),
};
export const ALARM_MANAGEMENT_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Alarm management created successfully',
  UPDATE_SUCCESS: 'Alarm management updated successfully',
  DELETE_SUCCESS: 'Alarm management deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Alarm management not found',
};

export const getAlertMessage = (tagName: string, value: number, low: number, high: number, date: string) => {
  if (value > high) {
    return `The ${tagName} value has exceeded the maximum threshold (${high}). Current reading: ${value} on ${date}. Please take necessary actions.`;
  } else {
    return `The ${tagName} value has fallen below the minimum threshold (${low}). Current reading: ${value} on ${date}. Please take necessary actions.`;
  }
};

export const getEmailSubject = (tagName: string, value: number, high: number) => {
  if (value > high) {
    return `Alert: ${tagName} Value Exceeded Maximum Threshold`;
  } else {
    return `Alert: ${tagName} Value Dropped Below Minimum Threshold`;
  }
};
