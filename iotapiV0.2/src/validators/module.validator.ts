import { COMMON_VALIDATION_MESSAGES, MODULE_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createModuleSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: MODULE_VALIDATION_MESSAGES.NAME }),
    path: z.string().min(1, { message: MODULE_VALIDATION_MESSAGES.PATH }),
    position: z.number(),
    activeIconUrl: z.string().optional(),
    inActiveIconUrl: z.string().optional(),
    parentModule: objectId.optional(),
    permissions: z.array(objectId).optional(),
    isChild: z.boolean().optional(),
  }),
});

export const getModulesSchema = z.object({
  query: z.object({
    name: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getModulesByRoleSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const getModuleSchema = z.object({
  params: z.object({
    moduleId: objectId,
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const updateModuleSchema = z.object({
  params: z.object({
    moduleId: objectId,
  }),
  body: z
    .object({
      name: z.string().optional(),
      activeIconUrl: z.string().optional(),
      inActiveIconUrl: z.string().optional(),
      path: z.string().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
      position: z.number().optional(),
      parentModule: objectId.optional(),
      permissions: z
        .object({
          new: z.array(objectId).optional(),
          removed: z.array(objectId).optional(),
        })
        .optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const deleteModuleSchema = z.object({
  params: z.object({
    moduleId: objectId,
  }),
});

export type CreateModuleDto = z.infer<typeof createModuleSchema>['body'];
export type UpdateModuleDto = z.infer<typeof updateModuleSchema>['body'];
export type GetModulesDto = z.infer<typeof getModulesSchema>['query'];
