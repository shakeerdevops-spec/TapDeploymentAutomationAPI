import { ALARM_HISTORY_VALIDATION_MESSAGES } from '@src/constants';
import { objectId } from './common.validator';
import { z } from 'zod';

export const createAlarmHistorySchema = z.object({
  body: z.object({
    tagAddress: z.number({ required_error: ALARM_HISTORY_VALIDATION_MESSAGES.TAG_ADDRESS }),
    minimumValue: z.number({ required_error: ALARM_HISTORY_VALIDATION_MESSAGES.MINIMUM_VALUE }),
    maximumValue: z.number({ required_error: ALARM_HISTORY_VALIDATION_MESSAGES.MAXIMUM_VALUE }),
    value: z.number({ required_error: ALARM_HISTORY_VALIDATION_MESSAGES.VALUE }),
    description: z.string().min(1, { message: ALARM_HISTORY_VALIDATION_MESSAGES.DESCRIPTION }),
  }),
});

export const getAlarmHistorysSchema = z.object({
  body: z.object({
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
    tagAddress: z.number().int().optional(),
    highLowFilter: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
  }),
});

export const getAlarmHistorySchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreateAlarmHistoryDto = z.infer<typeof createAlarmHistorySchema>['body'];
export type GetAlarmHistorysDto = z.infer<typeof getAlarmHistorysSchema>['body'];
