import { z } from 'zod';

export const downloadReportsSchema = z.object({
  query: z.object({
    format: z.enum(['pdf', 'xlsx', 'csv']).default('xlsx'),
    startDate: z.string(),
    endDate: z.string(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
    interval: z.number(),
  }),
});
export const downloadAlarmHistorySchema = z.object({
  query: z.object({
    format: z.enum(['pdf', 'xlsx', 'csv']).default('xlsx'),
    startDate: z.string(),
    endDate: z.string(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
  }),
});
export type DownloadReportsDTO = z.infer<typeof downloadReportsSchema>['query'];
export type DownloadAlarmHistoryDTO = z.infer<typeof downloadAlarmHistorySchema>['query'];
