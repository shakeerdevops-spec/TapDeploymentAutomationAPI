import { objectId } from './common.validator';
import { z } from 'zod';

export const insertTagValueSchema = z.object({
  body: z.object({
    tagName: z.string(),
    tagAddress: z.number().gt(0, { message: 'Invalid address' }),
    tagId: objectId,
    clientId: objectId,
    deviceId: objectId,
    value: z.number(),
    low: z.number(),
    high: z.number(),
    createdAt: z.date(),
  }),
});

export const getTagsChartData = z.object({
  body: z.object({
    addresses: z.array(z.number()).nonempty(),
    tagName: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    year: z.number().optional(),
    isQuarter: z.boolean().optional(),
  }),
});

export type InsertTagValueDto = z.infer<typeof insertTagValueSchema>['body'];
export type GetTagsChartDataDto = z.infer<typeof getTagsChartData>['body'];
