import { COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM, TAG_UNITS_VALIDATION_MESSAGES } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createTagUnitsSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: TAG_UNITS_VALIDATION_MESSAGES.NAME_REQUIRED }),
    units: z.string().min(1, { message: TAG_UNITS_VALIDATION_MESSAGES.UNITS_REQUIRED }),
  }),
});
export const updateTagUnitsSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      name: z.string().min(1).optional(),
      units: z.string().min(1).optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});
export const getTagsUnitsSchema = z.object({
  query: z.object({
    name: z.string().min(1).optional(),
    units: z.string().min(1).optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
    sortBy: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
  }),
});
export const getTagUnitsSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});
export const deleteTagUnitsSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreateTagUnitsDto = z.infer<typeof createTagUnitsSchema>['body'];
export type UpdateTagUnitsDto = z.infer<typeof updateTagUnitsSchema>['body'];
export type GetTagsUnitsDto = z.infer<typeof getTagsUnitsSchema>['query'];
