import { ALARM_MANAGEMENT_VALIDATION_MESSAGES, COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createAlarmManagementSchema = z.object({
  body: z.object({
    notificationTypeId: objectId,
    value: z.string().min(1, { message: ALARM_MANAGEMENT_VALIDATION_MESSAGES.VALUE }),
  }),
});

export const updateAlarmManagementSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      value: z.string().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const getAlarmManagementsSchema = z.object({
  query: z.object({
    notificationTypeId: objectId.optional(),
    value: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
    sortBy: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
  }),
});

export const getAlarmRecipientsSchema = z.object({
  query: z.object({
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getAlarmManagementSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const deleteAlarmManagementSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreateAlarmManagementDto = z.infer<typeof createAlarmManagementSchema>['body'];
export type UpdateAlarmManagementDto = z.infer<typeof updateAlarmManagementSchema>['body'];
export type GetAlarmManagementsDto = z.infer<typeof getAlarmManagementsSchema>['query'];

export type GetAlarmRecipientsDto = z.infer<typeof getAlarmRecipientsSchema>['query'];
