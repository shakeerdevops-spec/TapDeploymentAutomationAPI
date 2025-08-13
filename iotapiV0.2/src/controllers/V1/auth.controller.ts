import { Request, Response } from 'express';

import { AUTH_RESPONSE_MESSAGES } from '@src/constants/auth.constants';
import AuthService from '@src/services/auth.service';
import { BaseController } from './base.controller';
import { HttpStatusCodes } from '@src/constants';

class AuthController extends BaseController {
  private authService: AuthService;

  constructor(authService: AuthService = new AuthService()) {
    super();
    this.authService = authService;
  }

  login = async (req: Request, res: Response): Promise<void> => {
    try {
      const resp = await this.authService.login(req);
      if (resp) {
        if (resp.jwt) {
          this.handleSuccess(res, resp.jwt, HttpStatusCodes.OK, resp.message);
        } else {
          this.handleSuccess(res, null, HttpStatusCodes.OK, resp.message);
        }
      } else {
        this.handleNotFound(res, AUTH_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, AUTH_RESPONSE_MESSAGES.ERROR);
    }
  };
  logout = async (req: Request, res: Response): Promise<void> => {
    try {
      const resp = await this.authService.logout(req);
      this.handleSuccess(res, null, HttpStatusCodes.OK, resp.message);
    } catch (error) {
      this.handleError(res, 500, AUTH_RESPONSE_MESSAGES.ERROR);
    }
  };

  forgotPassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const resp = await this.authService.forgotPassword(req.body.email);
      if (resp) {
        this.handleSuccess(res, resp, HttpStatusCodes.OK, AUTH_RESPONSE_MESSAGES.FORGOT_PWD_SUCCESS);
      } else {
        this.handleNotFound(res, AUTH_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, AUTH_RESPONSE_MESSAGES.ERROR);
    }
  };
  verifyOtp = async (req: Request, res: Response): Promise<void> => {
    try {
      const resp = await this.authService.verifyOtp(req.body);
      if (resp && resp.userId) {
        this.handleSuccess(res, { userId: resp.userId }, HttpStatusCodes.OK, AUTH_RESPONSE_MESSAGES.OTP_VERIFIED);
      } else if (resp && resp.message === AUTH_RESPONSE_MESSAGES.INVALID_OTP) {
        this.handleSuccess(res, null, HttpStatusCodes.UNAUTHORIZED, resp.message);
      } else {
        this.handleNotFound(res, AUTH_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, AUTH_RESPONSE_MESSAGES.ERROR);
    }
  };

  resetPassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const resp = await this.authService.resetPassword(req.body);
      if (resp) {
        if (resp.message === AUTH_RESPONSE_MESSAGES.RESET_PWD_SUCCESS) {
          this.handleSuccess(res, null, HttpStatusCodes.OK, resp.message);
        } else {
          this.handleSuccess(res, null, HttpStatusCodes.BAD_REQUEST, resp.message);
        }
      } else {
        this.handleNotFound(res, AUTH_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, AUTH_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default AuthController;
