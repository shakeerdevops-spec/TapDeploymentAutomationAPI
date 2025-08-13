import { COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM, USER_VALIDATION_MESSAGES } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createUserSchema = z.object({
  body: z.object({
    fullName: z.string().min(1, { message: USER_VALIDATION_MESSAGES.FULL_NAME }),
    clientId: objectId.optional(),
    mobileNumber: z.string().min(10, { message: USER_VALIDATION_MESSAGES.MOBILE_NUMBER }),
    whatsappNumber: z.string().min(10, { message: USER_VALIDATION_MESSAGES.WHATSAPP_NUMBER }),
    userId: z.string().min(1, { message: USER_VALIDATION_MESSAGES.USER_ID }),
    email: z.string().email({ message: USER_VALIDATION_MESSAGES.EMAIL }),
    roleId: objectId,
    groups: z.array(objectId).optional(),
  }),
});

export const getUsersSchema = z.object({
  query: z.object({
    fullName: z.string().optional(),
    clientId: z.string().optional(),
    roleId: z.string().optional(),
    whatsappNumber: z.string().optional(),
    group: objectId.optional(),
    userId: z.string().optional(),
    sortBy: z.string().optional(),
    limit: z.string().optional(),
    page: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
    search: z.string().optional(),
  }),
});

export const getUnassignedUsersSchema = z.object({
  query: z.object({
    group: objectId,
    clientId: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getUserSchema = z.object({
  params: z.object({
    userId: objectId,
  }),
});

export const updateUserSchema = z.object({
  params: z.object({
    userId: objectId,
  }),
  body: z
    .object({
      fullName: z.string().optional(),
      mobileNumber: z.string().optional(),
      whatsappNumber: z.string().optional(),
      userId: z.string().optional(),
      email: z.string().email().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
      password: z.string().optional(),
      isFirstTimeLogin: z.boolean().optional(),
      roleId: z.string().optional(),
      groups: z
        .object({
          addGroups: z.array(objectId).optional(),
          removeGroups: z.array(objectId).optional(),
        })
        .optional(),
      incorrectPasswordAttempts: z.number().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const deleteUserSchema = z.object({
  params: z.object({
    userId: objectId,
  }),
});

export type CreateUserDto = z.infer<typeof createUserSchema>['body'];
export type UpdateUserDto = z.infer<typeof updateUserSchema>['body'];
export type GetUsersDto = z.infer<typeof getUsersSchema>['query'];
export type GetUnassignedUsersSchema = z.infer<typeof getUnassignedUsersSchema>['query'];
