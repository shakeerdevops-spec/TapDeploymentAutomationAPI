import { COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createRegisterTypeSchema = z.object({
  body: z.object({
    name: z.string(),
    readCode: z.string(),
    writeCode: z.string().optional(),
    fromAddress: z.number(),
    toAddress: z.number(),
  }),
});

export const getRegisterTypesSchema = z.object({
  query: z.object({
    name: z.string().optional(),
    readCode: z.string().optional(),
    writeCode: z.string().optional(),
    fromAddress: z.number().optional(),
    toAddress: z.number().optional(),
    sortBy: z.string().optional(),
    limit: z.string().optional(),
    page: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const updateRegisterTypeSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      name: z.string().optional(),
      readCode: z.string().optional(),
      writeCode: z.string().optional(),
      fromAddress: z.number().optional(),
      toAddress: z.number().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const deleteRegisterTypeSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreateRegisterTypeDto = z.infer<typeof createRegisterTypeSchema>['body'];
export type GetRegisterTypesDto = z.infer<typeof getRegisterTypesSchema>['query'];
export type UpdateRegisterTypeDto = z.infer<typeof updateRegisterTypeSchema>['body'];
