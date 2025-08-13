import { DEVICE_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createLogSchema = z.object({
  body: z.object({
    clientId: objectId.optional(),
    module: z.string().min(1, { message: DEVICE_VALIDATION_MESSAGES.NAME }),
    action: z.string().min(1, { message: DEVICE_VALIDATION_MESSAGES.NAME }),
    description: z.string().min(1, { message: DEVICE_VALIDATION_MESSAGES.IP_ADDRESS }),
    actionBy: objectId.optional(),
  }),
});

export const getLogsSchema = z.object({
  query: z.object({
    clientId: objectId.optional(),
    module: z.string().optional(),
    action: z.string().optional(),
    actionBy: objectId.optional(),
    description: z.string().optional(),
    sortBy: z.string().optional(),
    limit: z.string().optional(),
    page: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
    startDate: z.string(),
    endDate: z.string(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
  }),
});

export type CreateLogDto = z.infer<typeof createLogSchema>['body'];
export type GetLogsDto = z.infer<typeof getLogsSchema>['query'];
