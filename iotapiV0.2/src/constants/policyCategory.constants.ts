import { getRequiredMessage } from '@src/utils';

export const POLICY_CATEGORY_VALIDATION_MESSAGES = {
  NAME: getRequiredMessage('Category name'),
};
export const POLICY_CATEGORY_RESPONSE_MESSAGES = {
  CREATE_SUCCESS: 'Category created successfully',
  UPDATE_SUCCESS: 'Category updated successfully',
  DELETE_SUCCESS: 'Category deleted successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'Category not found',
};
