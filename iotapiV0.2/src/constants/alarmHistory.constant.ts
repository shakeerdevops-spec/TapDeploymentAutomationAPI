import { getRequiredMessage } from '@src/utils';

export const ALARM_HISTORY_VALIDATION_MESSAGES = {
  TAG_ADDRESS: getRequiredMessage('Tag address'),
  MAXIMUM_VALUE: getRequiredMessage('MaximumValue'),
  MINIMUM_VALUE: getRequiredMessage('MinimumValue'),
  VALUE: getRequiredMessage('Value'),
  DESCRIPTION: getRequiredMessage('Description'),
};
export const ALARM_HISTORY_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Alarm history created successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Alarm history not found',
};
