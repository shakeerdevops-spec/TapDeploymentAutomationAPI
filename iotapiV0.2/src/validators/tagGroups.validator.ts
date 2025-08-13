import { COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM, TAG_GROUPS_VALIDATION_MESSAGES } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createTagGroupsSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: TAG_GROUPS_VALIDATION_MESSAGES.NAME }),
    clientId: objectId,
  }),
});

export const updateTagGroupsSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      name: z.string().optional(),
      tags: z
        .object({
          newTags: z.array(objectId).optional(),
          removeTags: z.array(objectId).optional(),
        })
        .optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const getTagGroupSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});
export const getTagGroupsSchema = z.object({
  query: z.object({
    name: z.string().optional(),
    clientId: z.string().optional(),
    search: z.string().optional(),
    tags: z.array(objectId).optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const deleteTagGroupsSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});
export type CreateTagGroupsSchemaDto = z.infer<typeof createTagGroupsSchema>['body'];
export type UpdateTagGroupsSchemaDto = z.infer<typeof updateTagGroupsSchema>['body'];
export type GetTagGroupsSchemaDto = z.infer<typeof getTagGroupsSchema>['query'];
