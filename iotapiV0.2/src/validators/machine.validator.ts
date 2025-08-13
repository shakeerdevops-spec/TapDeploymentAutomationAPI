import { COMMON_VALIDATION_MESSAGES, MACHINE_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createMachineSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: MACHINE_VALIDATION_MESSAGES.NAME }),
  }),
});
export const updateMachineSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      name: z.string().min(1).optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});
export const getMachineSchema = z.object({
  query: z.object({
    name: z.string().min(1).optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
    sortBy: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
  }),
});

export const getMachinesSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});
export const deleteMachineSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreateMachineDto = z.infer<typeof createMachineSchema>['body'];
export type UpdateMachineDto = z.infer<typeof updateMachineSchema>['body'];
export type GetMachineDto = z.infer<typeof getMachineSchema>['query'];
