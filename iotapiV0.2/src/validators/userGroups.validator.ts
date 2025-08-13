import { COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM, USER_GROUPS_VALIDATION_MESSAGES } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createUserGroupsSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: USER_GROUPS_VALIDATION_MESSAGES.NAME }),
    clientId: objectId,
  }),
});

export const updateUserGroupsSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      name: z.string().optional(),
      users: z
        .object({
          newUsers: z.array(objectId).optional(),
          removeUsers: z.array(objectId).optional(),
        })
        .optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const getUserGroupSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});
export const getUserGroupsSchema = z.object({
  query: z.object({
    name: z.string().optional(),
    clientId: z.string().optional(),
    users: z.array(objectId).optional(),
    search: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const deleteUserGroupsSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});
export type CreateUserGroupsSchemaDto = z.infer<typeof createUserGroupsSchema>['body'];
export type UpdateUserGroupsSchemaDto = z.infer<typeof updateUserGroupsSchema>['body'];
export type GetUserGroupsSchemaDto = z.infer<typeof getUserGroupsSchema>['query'];
