import { COMMON_VALIDATION_MESSAGES, PERMISSION_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createPermissionSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: PERMISSION_VALIDATION_MESSAGES.NAME }),
  }),
});

export const getPermissionsSchema = z.object({
  query: z.object({
    name: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getPermissionSchema = z.object({
  params: z.object({
    permissionId: objectId,
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const updatePermissionSchema = z.object({
  params: z.object({
    permissionId: objectId,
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

export const deletePermissionSchema = z.object({
  params: z.object({
    permissionId: objectId,
  }),
});

export type CreatePermissionDto = z.infer<typeof createPermissionSchema>['body'];
export type UpdatePermissionDto = z.infer<typeof updatePermissionSchema>['body'];
export type GetPermissionsDto = z.infer<typeof getPermissionsSchema>['query'];
