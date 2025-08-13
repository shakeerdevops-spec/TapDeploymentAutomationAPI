import { objectId } from './common.validator';
import { z } from 'zod';

export const getRolePermissionsSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const getRolePermissionSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const updateRolePermissionSchema = z.object({
  body: z.object({
    permissions: z.array(
      z.object({
        roleId: objectId,
        moduleId: objectId,
        permissions: z.array(objectId),
        parentModule: objectId.optional(),
      }),
    ),
  }),
});

export type UpdateRolePermissionDto = z.infer<typeof updateRolePermissionSchema>['body'];
export type GetRolePermissionsDto = z.infer<typeof getRolePermissionsSchema>['params'];
