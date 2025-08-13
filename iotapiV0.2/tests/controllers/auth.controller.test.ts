import {
  FORGOT_PASSWORD_REQ,
  FORGOT_PASSWORD_SUCCESS_RESP,
  JWT,
  LOGIN_FAIL_RESP,
  LOGIN_REQ_DATA,
  LOGIN_SUCCESS_RESP,
  RESET_PASSWORD_FAIL,
  RESET_PASSWORD_REQ,
  RESET_PASSWORD_SUCCESS,
  VERIFY_OTP_FAIL,
  VERIFY_OTP_REQ,
  VERIFY_OTP_SUCCESS,
} from '../mock';
import { Request, Response } from 'express';

import { AUTH_RESPONSE_MESSAGES } from '../../src/constants';
import AuthController from '../../src/controllers/V1/auth.controller';
import AuthService from '../../src/services/auth.service';
import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';

jest.mock('../../src/services/auth.service.ts');

describe('AuthController', () => {
  let authService: jest.Mocked<AuthService>;
  let authController: AuthController;

  beforeEach(() => {
    authService = new AuthService() as jest.Mocked<AuthService>;
    authController = new AuthController(authService);
  });

  describe('userLogin', () => {
    it('should login user and generate jwt', async () => {
      const req = LOGIN_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (authService.login as jest.Mock).mockResolvedValue(LOGIN_SUCCESS_RESP);

      await authController.login(req, res);

      expect(authService.login).toHaveBeenCalledWith(req);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: JWT,
        message: AUTH_RESPONSE_MESSAGES.LOGIN_SUCCESS,
      });
    });

    it('should verify credentials and return invalid user name or password information', async () => {
      const req = LOGIN_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (authService.login as jest.Mock).mockResolvedValue(LOGIN_FAIL_RESP);

      await authController.login(req, res);

      expect(authService.login).toHaveBeenCalledWith(req);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: null,
        message: AUTH_RESPONSE_MESSAGES.INVALID_PASSWORD,
      });
    });
  });

  describe('forgotPassword', () => {
    it('should verify email address and generate OTP', async () => {
      const req = FORGOT_PASSWORD_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (authService.forgotPassword as jest.Mock).mockResolvedValue(FORGOT_PASSWORD_SUCCESS_RESP);

      await authController.forgotPassword(req, res);

      expect(authService.forgotPassword).toHaveBeenCalledWith(req.body.email);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: FORGOT_PASSWORD_SUCCESS_RESP,
        message: AUTH_RESPONSE_MESSAGES.FORGOT_PWD_SUCCESS,
      });
    });

    it('should verify email and return user not found', async () => {
      const req = FORGOT_PASSWORD_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (authService.forgotPassword as jest.Mock).mockResolvedValue(null);

      await authController.forgotPassword(req, res);

      expect(authService.forgotPassword).toHaveBeenCalledWith(req.body.email);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.NOT_FOUND,
        data: null,
        message: AUTH_RESPONSE_MESSAGES.NOT_FOUND,
      });
    });
  });

  describe('verifyOtp', () => {
    it('should verify the OTP and return success response', async () => {
      const req = VERIFY_OTP_REQ as unknown as Request;

      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (authService.verifyOtp as jest.Mock).mockResolvedValue(VERIFY_OTP_SUCCESS);

      await authController.verifyOtp(req, res);

      expect(authService.verifyOtp).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        message: AUTH_RESPONSE_MESSAGES.OTP_VERIFIED,
        data: { userId: 'userId123' },
        error: undefined,
      });
    });

    it('should return OTP verification failure response', async () => {
      const req = VERIFY_OTP_REQ as unknown as Request;

      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (authService.verifyOtp as jest.Mock).mockResolvedValue(VERIFY_OTP_FAIL);

      await authController.verifyOtp(req, res);

      expect(authService.verifyOtp).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.UNAUTHORIZED);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.UNAUTHORIZED,
        message: AUTH_RESPONSE_MESSAGES.INVALID_OTP,
        data: null,
        error: undefined,
      });
    });
  });

  describe('resetPassword', () => {
    it('should successfully reset the password and return a success message', async () => {
      const req = RESET_PASSWORD_REQ as unknown as Request;

      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (authService.resetPassword as jest.Mock).mockResolvedValue(RESET_PASSWORD_SUCCESS);

      await authController.resetPassword(req, res);

      expect(authService.resetPassword).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        message: AUTH_RESPONSE_MESSAGES.RESET_PWD_SUCCESS,
        data: null, // Include this if your service actually returns this
        error: undefined, // Include this if your service actually returns this
      });
    });

    it('should return failure response if reset fails', async () => {
      const req = RESET_PASSWORD_REQ as unknown as Request;

      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      // Mock the service to simulate a failure response
      (authService.resetPassword as jest.Mock).mockResolvedValue(RESET_PASSWORD_FAIL);

      await authController.resetPassword(req, res);

      expect(authService.resetPassword).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.BAD_REQUEST);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.BAD_REQUEST,
        message: AUTH_RESPONSE_MESSAGES.INVALID_PASSWORD,
        data: null,
        error: undefined,
      });
    });
  });
});
