import { objectId } from './common.validator';
import { z } from 'zod';

export const getReportsSchema = z.object({
  body: z.object({
    startDate: z.string(),
    endDate: z.string(),
    interval: z.number(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
    start: z.number().optional(),
    limit: z.number().optional(),
  }),
});

export const getReportsByConfigIdSchema = z.object({
  body: z.object({
    configId: objectId,
    start: z.number().optional(),
    limit: z.number().optional(),
  }),
});

export type GetReportsDataDto = z.infer<typeof getReportsSchema>['body'];
export type GetReportsByConfigIdDto = z.infer<typeof getReportsByConfigIdSchema>['body'];
