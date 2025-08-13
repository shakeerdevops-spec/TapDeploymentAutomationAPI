import {
  FORGOT_PASSWORD_REQ,
  HASHED_PASSWORD,
  JWT,
  LOGIN_REQ_DATA,
  PASSWORD,
  RESET_PASSWORD_REQ,
  RESET_PASSWORD_SUCCESS,
  USER,
  VERIFY_OTP_FAIL,
  VERIFY_OTP_REQ,
  VERIFY_OTP_SUCCESS,
} from '../mock';
import { generateRandomStr, generateToken, hashPassword, validatePassword } from '../../src/utils';

import { AUTH_RESPONSE_MESSAGES } from '../../src/constants';
import AuthService from '../../src/services/auth.service';
import KafkaProducerFactory from '../../src/config/kafka/kafka';
import NotificationService from '../../src/services/notification.service';
import { Request } from 'express';
import UserService from '../../src/services/user.service';
import passport from 'passport';

jest.mock('../../src/services/user.service');
jest.mock('../../src/utils/index.ts');
jest.mock('../../src/utils/passport.ts');
jest.mock('../../src/services/notification.service.ts');
jest.mock('passport', () => ({
  authenticate: jest.fn(),
}));

describe('AuthController', () => {
  let authService: AuthService;
  let userService: UserService;
  let notificationService: NotificationService;
  let kafkaProducerFactory: KafkaProducerFactory;

  beforeEach(() => {
    userService = new UserService() as jest.Mocked<UserService>;
    authService = new AuthService(userService);
    notificationService = new NotificationService(kafkaProducerFactory);
  });

  describe('userLogin', () => {
    it('should login user and generate jwt', async () => {
      const req = LOGIN_REQ_DATA as unknown as Request;
      (passport.authenticate as jest.Mock).mockImplementation(
        (_strategy: string, callback: Function) => (_req: Request) => {
          callback(null, USER);
        },
      );

      (generateToken as jest.Mock).mockReturnValue(JWT);

      const resp = await authService.login(req);
      expect(resp).toEqual({ jwt: JWT });
    });

    it('should verify credentials and  return invalid user name or password information', async () => {
      const req = LOGIN_REQ_DATA as unknown as Request;
      (passport.authenticate as jest.Mock).mockImplementation(
        (_strategy: string, callback: Function) => (_req: Request) => {
          callback(null, null, { message: AUTH_RESPONSE_MESSAGES.INVALID_PASSWORD });
        },
      );

      const resp = await authService.login(req);
      expect(resp).toEqual({ message: AUTH_RESPONSE_MESSAGES.INVALID_PASSWORD });
    });
  });

  describe('forgotPassword', () => {
    it('should verify email address and generate OTP', async () => {
      const email = FORGOT_PASSWORD_REQ.body.email;

      (userService.getUserByEmail as jest.Mock).mockResolvedValue(USER);
      (generateRandomStr as jest.Mock).mockReturnValue(PASSWORD);
      (hashPassword as jest.Mock).mockReturnValue(HASHED_PASSWORD);
      const resp = await authService.forgotPassword(email);

      expect(userService.getUserByEmail).toHaveBeenCalledWith(email);
      expect(userService.updateUser).toHaveBeenCalledWith(USER.id, {
        password: HASHED_PASSWORD,
        isFirstTimeLogin: true,
      });
      expect(notificationService.sendEmail).toHaveBeenCalledWith(USER.id, {
        password: HASHED_PASSWORD,
        isFirstTimeLogin: true,
      });
      expect(resp).toEqual({ password: PASSWORD });
    });

    it('should verify email and  return user not found', async () => {
      const email = FORGOT_PASSWORD_REQ.body.email;

      (userService.getUserByEmail as jest.Mock).mockResolvedValue(null);
      const resp = await authService.forgotPassword(email);
      expect(userService.getUserByEmail).toHaveBeenCalledWith(email);
      expect(resp).toEqual(null);
    });
  });
  describe('verifyOtp', () => {
    it('should verify OTP and return user ID', async () => {
      const email = VERIFY_OTP_REQ.body.email;
      const otp = VERIFY_OTP_REQ.body.otp;

      (userService.getUserByEmail as jest.Mock).mockResolvedValue({
        ...USER,
        password: HASHED_PASSWORD,
      });
      (validatePassword as jest.Mock).mockResolvedValue(true);

      const resp = await authService.verifyOtp({ email, otp });

      expect(userService.getUserByEmail).toHaveBeenCalledWith(email);
      expect(validatePassword).toHaveBeenCalledWith(otp, HASHED_PASSWORD);
      expect(resp).toEqual(VERIFY_OTP_SUCCESS);
    });

    it('should return an error message for invalid OTP', async () => {
      const email = VERIFY_OTP_REQ.body.email;
      const otp = VERIFY_OTP_REQ.body.otp;

      (userService.getUserByEmail as jest.Mock).mockResolvedValue({
        ...USER,
        password: HASHED_PASSWORD,
      });
      (validatePassword as jest.Mock).mockResolvedValue(false);

      const resp = await authService.verifyOtp({ email, otp });

      expect(userService.getUserByEmail).toHaveBeenCalledWith(email);
      expect(validatePassword).toHaveBeenCalledWith(otp, HASHED_PASSWORD);
      expect(resp).toEqual(VERIFY_OTP_FAIL);
    });

    it('should return user not found if email does not exist', async () => {
      const email = VERIFY_OTP_REQ.body.email;

      (userService.getUserByEmail as jest.Mock).mockResolvedValue(null);

      const resp = await authService.verifyOtp({ email, otp: PASSWORD });

      expect(userService.getUserByEmail).toHaveBeenCalledWith(email);
      expect(resp).toEqual({ message: AUTH_RESPONSE_MESSAGES.NOT_FOUND });
    });
  });
  describe('resetPassword', () => {
    it('should reset password and return success message', async () => {
      const reqData = RESET_PASSWORD_REQ.body;

      (hashPassword as jest.Mock).mockReturnValue(HASHED_PASSWORD);
      (userService.updateUser as jest.Mock).mockResolvedValue(undefined);

      const resp = await authService.resetPassword(reqData);

      expect(hashPassword).toHaveBeenCalledWith(reqData.newPassword);
      expect(userService.updateUser).toHaveBeenCalledWith(reqData.userId, {
        password: HASHED_PASSWORD,
        isFirstTimeLogin: false,
      });
      expect(resp).toEqual(RESET_PASSWORD_SUCCESS);
    });

    it('should return error message if passwords do not match', async () => {
      const reqData = {
        userId: 'user123',
        newPassword: 'newPassword123',
        confirmPassword: 'differentPassword123',
      };

      const resp = await authService.resetPassword(reqData);

      expect(resp).toEqual({ message: AUTH_RESPONSE_MESSAGES.PASSWORDS_DO_NOT_MATCH });
    });
  });
});
