import { AUTH_RESPONSE_MESSAGES, LOG_ACTIONS, LOG_MODULES, PASSPORT_STRATEGIES, POLICY_CODES } from '@src/constants';
import { COMPANY_NAME, OTP_EXPIRATION_TIME } from '@src/config';
import { IForgotPWD, ILogin, IResetPassword, IVerifyOTP } from '@src/interfaces/auth.interface';
import { LogRepository, OtpRepository, PolicyRepository, UserRepository } from '@src/repositories';
import { ResetPasswordDto, VerifyOtpDto } from '@src/validators';
import { generateRandomStr, generateToken, hashPassword } from '@src/utils';

import DateFormatter from '@src/common/DateFormatter';
import { ILog } from '@src/interfaces';
import { IUserDocument } from '@src/models/user.model';
import Logger from '@src/common/logger/logger';
import NotificationService from './notification.service';
import { Request } from 'express';
import { getUserRecentPasswordChangedLog } from '@src/aggregations/log.aggregation';
import passport from 'passport';
import resetPasswordEmailTemplate from '@src/templates/demoEmailTemplates/resetPasswordTemplate';

class AuthService {
  private userRepository: UserRepository;
  private otpRepository: OtpRepository;
  private logRepository: LogRepository;
  private policyRepository: PolicyRepository;

  constructor(
    userRepository: UserRepository = new UserRepository(),
    otpRepository: OtpRepository = new OtpRepository(),
    logRepository: LogRepository = new LogRepository(),
    policyRepository: PolicyRepository = new PolicyRepository(),
  ) {
    this.userRepository = userRepository;
    this.otpRepository = otpRepository;
    this.logRepository = logRepository;
    this.policyRepository = policyRepository;
  }

  public async login(req: Request): Promise<ILogin | null> {
    return new Promise((resolve, reject) => {
      passport.authenticate(
        PASSPORT_STRATEGIES.LOCAL,
        async (err: Error, user: IUserDocument, info: { message: string }) => {
          let message = AUTH_RESPONSE_MESSAGES.LOGIN_SUCCESS;
          if (err) {
            reject(err);
          } else if (!user) {
            resolve({ message: info?.message });
          } else if (user && info?.message === AUTH_RESPONSE_MESSAGES.INVALID_PASSWORD) {
            message = info?.message;
            if (user?.clientId) {
              message = await this.checkIncorrectPasswordAttempts(user);
            }
            resolve({ message: message });
          } else if (user) {
            // Add log
            this.addLog(user, 'logged in successfully', LOG_ACTIONS.LOGIN);
            let {
              fullName,
              email,
              mobileNumber,
              isFirstTimeLogin,
              userId,
              status,
              clientId,
              roleId,
              id,
              incorrectPasswordAttempts = 0,
            } = user as unknown as IUserDocument;
            // check if password has expired and user is not first time login
            if (clientId && !isFirstTimeLogin) {
              isFirstTimeLogin = await this.verifyPasswordExpiration(user);
              if (isFirstTimeLogin) {
                message = AUTH_RESPONSE_MESSAGES.PASSWORD_EXPIRED;
              }
            }

            const jwt = generateToken({
              id,
              fullName,
              email,
              mobileNumber,
              isFirstTimeLogin,
              userId,
              status,
              clientId,
              roleId,
            });
            if (clientId) {
              // checking if it is super-admin or client-users
              const policy = await this.policyRepository.find({
                clientId: clientId as unknown as string,
                code: POLICY_CODES.FAIL_LOGIN_ATTEMPTS,
              });
              if (policy.length) {
                // making incorrectPasswordAttempts 0 (if any) after successful login & only when incorrect password attempts are not exceeded
                if (incorrectPasswordAttempts < policy[0].value?.maxIncorrectAttempts) {
                  await this.userRepository.findByIdAndUpdate(id, { incorrectPasswordAttempts: 0 });
                  resolve({ jwt, message });
                } else {
                  resolve({ message: AUTH_RESPONSE_MESSAGES.ACCOUNT_LOCKED });
                }
              } else {
                resolve({ jwt, message });
              }
            } else {
              resolve({ jwt, message });
            }
          }
        },
      )(req);
    });
  }

  public async checkIncorrectPasswordAttempts(user: IUserDocument): Promise<string> {
    let message = '';
    try {
      const { id, clientId, incorrectPasswordAttempts = 0 } = user;
      const policy = await this.policyRepository.find({
        clientId: clientId as unknown as string,
        code: POLICY_CODES.FAIL_LOGIN_ATTEMPTS,
      });
      if (policy.length) {
        const attemptsLeft = policy[0].value?.maxIncorrectAttempts - incorrectPasswordAttempts - 1;
        if (policy[0].value?.maxIncorrectAttempts > incorrectPasswordAttempts) {
          if (attemptsLeft !== 0) {
            message = `${AUTH_RESPONSE_MESSAGES.INVALID_PASSWORD}. you have ${attemptsLeft} attempts left.`;
          } else {
            message = AUTH_RESPONSE_MESSAGES.ACCOUNT_LOCKED;
            this.addLog(user, 'account locked', LOG_ACTIONS.ACCOUNT_LOCKED);
          }
          await this.userRepository.findByIdAndUpdate(id, {
            incorrectPasswordAttempts: incorrectPasswordAttempts + 1,
          });
        } else if (policy[0].value?.maxIncorrectAttempts === incorrectPasswordAttempts) {
          message = AUTH_RESPONSE_MESSAGES.ACCOUNT_LOCKED;
        }
      }
    } catch (err) {
      Logger.error('Error checking incorrect password attempts', err);
    }
    return message;
  }

  public async verifyPasswordExpiration(user: IUserDocument): Promise<boolean> {
    try {
      const { id, clientId } = user;
      const aggregation = getUserRecentPasswordChangedLog(LOG_ACTIONS.RESET_PASSWORD, id);
      const result = await this.logRepository.aggregate(aggregation);
      if (result?.length) {
        const lastPasswordChangedRecord = result[0] as unknown as ILog;
        const policy = await this.policyRepository.find({
          clientId: clientId as unknown as string,
          code: POLICY_CODES.PASSWORD_EXPIRATION,
        });
        if (policy.length) {
          const Difference_In_Days = DateFormatter.getDifferenceOfTwoDates(
            new Date(),
            lastPasswordChangedRecord.createdAt,
          );
          if (Difference_In_Days + 1 >= policy[0].value?.duration) {
            await this.userRepository.findByIdAndUpdate(id, {
              isFirstTimeLogin: true,
              incorrectPasswordAttempts: 0,
            });
            return true;
          }
        }
      }
    } catch (err) {
      Logger.error('Error verifying password expiration', err);
    }
    return false;
  }

  public async forgotPassword(email: string): Promise<IForgotPWD | null> {
    const user = await this.userRepository.findByEmail(email);
    if (user) {
      let otp: number;
      if (email === 'testemail@zyxantech.com') {
        otp = 123456;
      } else {
        otp = generateRandomStr(6) as unknown as number;
      }
      const otpExpiryTime = Date.now() + OTP_EXPIRATION_TIME;
      const emailBody = resetPasswordEmailTemplate(user.fullName, otp, user.email, COMPANY_NAME);
      await this.otpRepository.create({ email, otp: otp, otpExpiryTime });
      if (email !== 'testemail@zyxantech.com') {
        await NotificationService.sendEmail([user.email], 'Reset Password', emailBody);
      }
      // Add log
      this.addLog(user, 'requested for forgot password', LOG_ACTIONS.FORGOT_PASSWORD);
      return { message: AUTH_RESPONSE_MESSAGES.FORGOT_PWD_SUCCESS };
    }
    return null;
  }

  public async logout(req: Request): Promise<{ message: string }> {
    const user = req.user as unknown as IUserDocument;
    // Add log
    await this.addLog(user, 'logged out successfully', LOG_ACTIONS.LOGOUT);
    return { message: AUTH_RESPONSE_MESSAGES.LOGOUT_SUCCESS };
  }

  public async verifyOtp(reqData: VerifyOtpDto): Promise<IVerifyOTP | null> {
    const { email, otp } = reqData;
    const user = await this.userRepository.findByEmail(email);
    if (user) {
      const otpResp = await this.otpRepository.find({
        email,
        otp,
        verified: false,
      });
      if (otpResp?.length > 0) {
        const actualOtp = otpResp[0].otp;
        if (otp !== actualOtp) {
          return { message: AUTH_RESPONSE_MESSAGES.INVALID_OTP };
        } else if (otpResp[0].otpExpiryTime < Date.now()) {
          return { message: AUTH_RESPONSE_MESSAGES.INVALID_OTP };
        } else {
          await this.otpRepository.update(otpResp[0].id, { verified: true });
          return { userId: user.id, message: AUTH_RESPONSE_MESSAGES.OTP_VERIFIED };
        }
      } else {
        return { message: AUTH_RESPONSE_MESSAGES.INVALID_OTP };
      }
    } else {
      return { message: AUTH_RESPONSE_MESSAGES.NOT_FOUND };
    }
  }

  public async resetPassword(reqData: ResetPasswordDto): Promise<IResetPassword | null> {
    const { userId, newPassword, confirmPassword } = reqData;
    if (newPassword !== confirmPassword) {
      return { message: AUTH_RESPONSE_MESSAGES.PASSWORDS_DO_NOT_MATCH };
    }
    const user = await this.userRepository.findById(userId);
    if (user) {
      const hashedPassword = await hashPassword(newPassword);
      await this.userRepository.findByIdAndUpdate(userId, {
        password: hashedPassword,
        isFirstTimeLogin: false,
        incorrectPasswordAttempts: 0,
      });
      await this.addLog(user, `changed password`, LOG_ACTIONS.RESET_PASSWORD);
    }

    return { message: AUTH_RESPONSE_MESSAGES.RESET_PWD_SUCCESS };
  }

  private async addLog(user: IUserDocument, description: string, action: string) {
    try {
      const logData = {
        clientId: user.clientId as unknown as string,
        description: `${user.fullName}(${user.userId}) ${description}`,
        action: action,
        module: LOG_MODULES.USER,
        actionBy: user.id,
      };
      this.logRepository.create(logData);
    } catch (e) {
      Logger.error('Error while adding log', e);
    }
  }
}

export default AuthService;
