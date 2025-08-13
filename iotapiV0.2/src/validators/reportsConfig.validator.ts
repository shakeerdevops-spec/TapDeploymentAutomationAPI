import { COMMON_VALIDATION_MESSAGES, REPORTS_CONFIG_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createFormattedReportsConfigSchema = z.object({
  body: z.object({
    clientId: objectId,
    startTime: z.date({ required_error: REPORTS_CONFIG_VALIDATION_MESSAGES.START_TIME }),
    endTime: z.date().optional(),
    interval: z.number({ required_error: REPORTS_CONFIG_VALIDATION_MESSAGES.INTERVAL }),
    name: z.string().min(1, { message: REPORTS_CONFIG_VALIDATION_MESSAGES.NAME }),
    tags: z.array(objectId).min(1, { message: REPORTS_CONFIG_VALIDATION_MESSAGES.TAGS }),
  }),
});
export const createReportsConfigSchema = z.object({
  body: z.object({
    clientId: objectId,
    startTime: z.string().min(1, { message: REPORTS_CONFIG_VALIDATION_MESSAGES.START_TIME }),
    endTime: z.string().optional(),
    interval: z.number({ required_error: REPORTS_CONFIG_VALIDATION_MESSAGES.INTERVAL }),
    name: z.string().min(1, { message: REPORTS_CONFIG_VALIDATION_MESSAGES.NAME }),
    tags: z.array(objectId).min(1, { message: REPORTS_CONFIG_VALIDATION_MESSAGES.TAGS }),
  }),
});
export const updateReportsConfigSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      endTime: z.string().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});
export const updateReportsFormattedConfigSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      endTime: z.date().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});
export const getReportsConfigSchema = z.object({
  query: z.object({
    clientId: objectId.optional(),
    startDate: z.string(),
    endDate: z.string(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
    interval: z.number().optional(),
    status: z.string().optional(), // active, history
    limit: z.string().optional(),
    page: z.string().optional(),
  }),
});

export const getReportsFormattedConfigSchema = z.object({
  query: z.object({
    startTime: z.date().optional(),
    endTime: z.date().optional(),
    interval: z.number().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getReportConfigSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const deleteReportsConfigSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreateReportsConfigDto = z.infer<typeof createReportsConfigSchema>['body'];
export type UpdateReportsConfigDto = z.infer<typeof updateReportsConfigSchema>['body'];
export type UpdateReportsFormattedConfigDto = z.infer<typeof updateReportsFormattedConfigSchema>['body'];
export type CreateFormattedConfigDto = z.infer<typeof createFormattedReportsConfigSchema>['body'];
export type GetReportsConfigDto = z.infer<typeof getReportsConfigSchema>['query'];
export type GetReportsFormattedConfigDto = z.infer<typeof getReportsFormattedConfigSchema>['query'];
