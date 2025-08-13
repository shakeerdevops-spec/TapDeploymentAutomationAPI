import { AUTH_VALIDATION_MESSAGES } from '@src/constants';
import { z } from 'zod';

export const loginSchema = z.object({
  body: z.object({
    email: z.string().min(1, { message: AUTH_VALIDATION_MESSAGES.EMAIL }),
    password: z.string().min(1, { message: AUTH_VALIDATION_MESSAGES.PASSWORD }),
  }),
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.string().min(1, { message: AUTH_VALIDATION_MESSAGES.EMAIL }),
  }),
});

export const resetPasswordScheme = z.object({
  body: z.object({
    userId: z.string().min(1, { message: AUTH_VALIDATION_MESSAGES.USER_ID }),
    newPassword: z.string().min(1, { message: AUTH_VALIDATION_MESSAGES.NEW_PASSWORD }),
    confirmPassword: z.string().min(1, { message: AUTH_VALIDATION_MESSAGES.RE_ENTER_PASSWORD }),
  }),
});

export const verifyOtpScheme = z.object({
  body: z.object({
    email: z.string().min(1, { message: AUTH_VALIDATION_MESSAGES.EMAIL }),
    otp: z.number().min(1, { message: AUTH_VALIDATION_MESSAGES.OTP }),
  }),
});

export type VerifyOtpDto = z.infer<typeof verifyOtpScheme>['body'];
export type ResetPasswordDto = z.infer<typeof resetPasswordScheme>['body'];
