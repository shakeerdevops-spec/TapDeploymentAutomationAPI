import { APP_SECRET, JWT_EXPIRY_TIME, SALT_ROUNDS } from '@src/config';

import ApiError from './api.error';
import Bcrypt from 'bcrypt';
import { IUserWithId } from '@src/interfaces';
import type { StringValue } from 'ms';
import jwt from 'jsonwebtoken';

const getRequiredMessage = (fieldName: string): string => {
  return `${fieldName} is required`;
};

const generateRandomStr = (length = 6): string => {
  const len = length;
  const arr = '1234567890';
  let ans = '';
  for (var i = len; i > 0; i--) {
    ans += arr[Math.floor(Math.random() * arr.length)];
  }
  return ans;
};

const hashPassword = async (password: string) => {
  const salt = await Bcrypt.genSalt(SALT_ROUNDS);
  return await Bcrypt.hash(password, salt);
};

const validatePassword = async (password: string, userPassword: string): Promise<boolean> => {
  return await Bcrypt.compare(password, userPassword);
};

const generateToken = (user: IUserWithId): string => {
  return jwt.sign(user, APP_SECRET, {
    expiresIn: JWT_EXPIRY_TIME as unknown as StringValue,
  });
};

export { ApiError, generateRandomStr, generateToken, getRequiredMessage, hashPassword, validatePassword };
