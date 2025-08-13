import { COMMON_VALIDATION_MESSAGES, NOTIFICATION_TYPE_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createNotificationTypeSchema = z.object({
  body: z.object({
    notificationType: z.string().min(1, { message: NOTIFICATION_TYPE_VALIDATION_MESSAGES.NOTIFICATION_TYPE }),
  }),
});

export const updateNotificationTypeSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      notificationType: z.string().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const getNotificationTypesSchema = z.object({
  query: z.object({
    notificationType: z.string().optional(),
    sortBy: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getNotificationTypeSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const deleteNotificationTypeSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreateNotificationTypeDto = z.infer<typeof createNotificationTypeSchema>['body'];
export type UpdateNotificationTypeDto = z.infer<typeof updateNotificationTypeSchema>['body'];
export type GetNotificationTypesDto = z.infer<typeof getNotificationTypesSchema>['query'];
