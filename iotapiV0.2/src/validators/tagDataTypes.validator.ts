import { COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM, TAG_DATA_TYPES_VALIDATION_MESSAGES } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createTagDataTypesSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: TAG_DATA_TYPES_VALIDATION_MESSAGES.NAME }),
    bitSize: z.number({ required_error: TAG_DATA_TYPES_VALIDATION_MESSAGES.REGISTER_COUNT }),
  }),
});
export const updateTagDataTypesSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      name: z.string().min(1).optional(),
      bitSize: z.number().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});
export const getTagDataTypesSchema = z.object({
  query: z.object({
    name: z.string().min(1).optional(),
    bitSize: z.number().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
    sortBy: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
  }),
});

export const getTagDataTypeSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});
export const deleteTagDataTypesSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreateTagDataTypesDto = z.infer<typeof createTagDataTypesSchema>['body'];
export type UpdateTagDataTypesDto = z.infer<typeof updateTagDataTypesSchema>['body'];
export type GetTagDataTypesDto = z.infer<typeof getTagDataTypesSchema>['query'];
