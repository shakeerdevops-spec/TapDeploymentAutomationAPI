import { getRequiredMessage } from '@src/utils';

export const TAG_VALIDATION_MESSAGES = {
  TAG_UNITS_ID: getRequiredMessage('TagUnits id'),
  DEVICE_ID: getRequiredMessage('Device id'),
  TAG_ADDRESS: getRequiredMessage('Tag address'),
  HIGH_VALUE: getRequiredMessage('High value'),
  LOW_VALUE: getRequiredMessage('Low value'),
  ACTUAL_VALUE: getRequiredMessage('Actual value'),
  TAG_TYPE: getRequiredMessage('Tag type'),
};
export const TAG_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Tag created successfully',
  UPDATE_SUCCESS: 'Tag updated successfully',
  DELETE_SUCCESS: 'Tag deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Tag not found',
  DUPLICATE_TAG: 'Tag with this device ID and register number already exists',
  WRITE_SUCCESS: 'Tag value updated successfully',
};
