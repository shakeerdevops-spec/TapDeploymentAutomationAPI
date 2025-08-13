import { COMMON_VALIDATION_MESSAGES } from '@src/constants';
import { z } from 'zod';

export const createOtpSchema = z.object({
  body: z.object({
    email: z.string(),
    otp: z.number(),
    otpExpiryTime: z.number(),
  }),
});

export const getOtpSchema = z.object({
  query: z.object({
    email: z.string(),
    otp: z.number(),
    verified: z.boolean(),
  }),
});

export const updateOtpSchema = z.object({
  body: z
    .object({
      verified: z.boolean().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export type CreateOtpDto = z.infer<typeof createOtpSchema>['body'];
export type UpdateOtpDto = z.infer<typeof updateOtpSchema>['body'];
export type GetOtpDto = z.infer<typeof getOtpSchema>['query'];
