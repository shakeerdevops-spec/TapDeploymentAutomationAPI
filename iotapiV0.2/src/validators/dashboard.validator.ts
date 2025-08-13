import { COMMON_VALIDATION_MESSAGES, DASHBOARD_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createDashboardSchema = z.object({
  body: z.object({
    title: z.string().min(1, { message: DASHBOARD_VALIDATION_MESSAGES.TITLE }),
    clientId: objectId,
  }),
});

export const updateDashboardSchema = z.object({
  params: z.object({
    dashboardId: objectId,
  }),
  body: z
    .object({
      title: z.string().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const getDashboardSchema = z.object({
  params: z.object({
    dashboardId: objectId,
  }),
});
export const getDashboardsSchema = z.object({
  query: z.object({
    title: z.string().optional(),
    clientId: z.string().optional(),
    searchValue: z.string().optional(),
    sortBy: z.string().optional(),
    limit: z.string().optional(),
    page: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const deleteDashboardSchema = z.object({
  params: z.object({
    dashboardId: objectId,
  }),
});
export type CreateDashboardSchemaDto = z.infer<typeof createDashboardSchema>['body'];
export type UpdateDashboardSchemaDto = z.infer<typeof updateDashboardSchema>['body'];
export type GetDashboardsSchemaDto = z.infer<typeof getDashboardsSchema>['query'];
