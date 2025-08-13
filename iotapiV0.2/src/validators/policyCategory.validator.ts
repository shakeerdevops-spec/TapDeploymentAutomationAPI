import { COMMON_VALIDATION_MESSAGES, POLICY_CATEGORY_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createPolicyCategorySchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: POLICY_CATEGORY_VALIDATION_MESSAGES.NAME }),
  }),
});

export const getPolicyCategoriesSchema = z.object({
  query: z.object({
    name: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getPolicyCategorySchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const updatePolicyCategorySchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      name: z.string().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const deletePolicyCategorySchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreatePolicyCategoryDto = z.infer<typeof createPolicyCategorySchema>['body'];
export type UpdatePolicyCategoryDto = z.infer<typeof updatePolicyCategorySchema>['body'];
export type GetPolicyCategoriesDto = z.infer<typeof getPolicyCategoriesSchema>['query'];
