import { getRequiredMessage } from '@src/utils';

export const AUTH_VALIDATION_MESSAGES = {
  EMAIL: getRequiredMessage('Email'),
  NEW_PASSWORD: getRequiredMessage('New Password'),
  RE_ENTER_PASSWORD: getRequiredMessage('Re enter password'),
  USER_ID: getRequiredMessage('User id'),
  PASSWORD: getRequiredMessage('Password'),
  OTP: getRequiredMessage('OTP'),
};

export const AUTH_RESPONSE_MESSAGES = {
  FORGOT_PWD_SUCCESS: 'Recovery OTP sent on provided email address.',
  RESET_PWD_SUCCESS: 'Password updated successfully',
  LOGIN_SUCCESS: 'Logged in successfully',
  LOGOUT_SUCCESS: 'Logged out successfully',
  ERROR: 'An error occurred',
  NOT_FOUND: 'No user exists with this email address',
  INVALID_PASSWORD: 'Invalid username or password',
  UNAUTHORIZED: 'Unauthorized',
  PASSWORDS_DO_NOT_MATCH: 'Password not match',
  OTP_VERIFIED: 'OTP verified successfully',
  INVALID_OTP: 'Invalid OTP',
  PASSWORD_EXPIRED: 'Your password has expired. Please reset.',
  ACCOUNT_LOCKED: 'Your account is locked',
};
