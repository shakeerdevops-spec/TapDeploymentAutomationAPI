import { COMMON_VALIDATION_MESSAGES, ROLE_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createRoleSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: ROLE_VALIDATION_MESSAGES.NAME }),
    clientId: z.string().optional(),
    isSuperAdmin: z.boolean().optional(),
  }),
});

export const getRolesSchema = z.object({
  query: z.object({
    searchValue: z.string().optional(),
    name: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
    clientId: z.string().optional(),
  }),
});

export const getRoleSchema = z.object({
  params: z.object({
    roleId: objectId,
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const updateRoleSchema = z.object({
  params: z.object({
    roleId: objectId,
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

export const deleteRoleSchema = z.object({
  params: z.object({
    roleId: objectId,
  }),
});

export type CreateRoleDto = z.infer<typeof createRoleSchema>['body'];
export type UpdateRoleDto = z.infer<typeof updateRoleSchema>['body'];
export type GetRolesDto = z.infer<typeof getRolesSchema>['query'];
