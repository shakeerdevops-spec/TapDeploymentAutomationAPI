import { COMMON_VALIDATION_MESSAGES, POLICY_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createPolicySchema = z.object({
  body: z.object({
    title: z.string().min(1, { message: POLICY_VALIDATION_MESSAGES.TITLE }),
    description: z.string().min(1, { message: POLICY_VALIDATION_MESSAGES.DESCRIPTION }),
    value: z.any(),
    clientId: objectId,
    categoryId: objectId,
    code: z.string().min(1, { message: POLICY_VALIDATION_MESSAGES.CODE }),
  }),
});

export const getPoliciesSchema = z.object({
  query: z.object({
    title: z.string().optional(),
    clientId: objectId.optional(),
    categoryId: objectId.optional(),
    code: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getPolicySchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const updatePolicySchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      description: z.string().optional(),
      value: z.any().optional(),
      status: z.string().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const deletePolicySchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreatePolicyDto = z.infer<typeof createPolicySchema>['body'];
export type UpdatePolicyDto = z.infer<typeof updatePolicySchema>['body'];
export type GetPoliciesDto = z.infer<typeof getPoliciesSchema>['query'];
