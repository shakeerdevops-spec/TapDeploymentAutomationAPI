import { COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM, TAG_VALIDATION_MESSAGES } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createTagSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: TAG_VALIDATION_MESSAGES.TAG_TYPE }),
    clientId: objectId,
    dataTypeId: objectId,
    deviceId: objectId,
    machineId: objectId,
    registerTypeId: objectId,
    tagType: z.string().min(1, { message: TAG_VALIDATION_MESSAGES.TAG_TYPE }),
    tagAddress: z.number({ required_error: TAG_VALIDATION_MESSAGES.TAG_ADDRESS }),
    highValue: z.number({ required_error: TAG_VALIDATION_MESSAGES.HIGH_VALUE }),
    lowValue: z.number({ required_error: TAG_VALIDATION_MESSAGES.LOW_VALUE }),
    groups: z.array(objectId).optional(),
  }),
});

export const updateTagSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      name: z.string().optional(),
      clientId: objectId.optional(),
      dataTypeId: z.string().optional(),
      machineId: z.string().optional(),
      deviceId: z.string().optional(),
      registerTypeId: objectId.optional(),
      tagType: z.string().optional(),
      tagAddress: z.number().optional(),
      highValue: z.number().optional(),
      lowValue: z.number().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
      groups: z
        .object({
          addGroups: z.array(objectId).optional(),
          removeGroups: z.array(objectId).optional(),
        })
        .optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const getTagsSchema = z.object({
  query: z.object({
    name: z.string().optional(),
    clientId: objectId.optional(),
    dataTypeId: objectId.optional(),
    deviceId: objectId.optional(),
    machineId: objectId.optional(),
    group: objectId.optional(),
    tagType: z.string().min(1).optional(),
    search: z.string().optional(),
    sortBy: z.string().optional(),
    limit: z.string().optional(),
    page: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getUnassignedTagsSchema = z.object({
  query: z.object({
    group: objectId,
    clientId: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getTagSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const deleteTagSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const writeTagDataSchema = z.object({
  body: z.object({
    deviceId: objectId,
    tagId: objectId,
    value: z.number(),
    previousValue: z.number(),
  }),
});

export type CreateTagDto = z.infer<typeof createTagSchema>['body'];
export type UpdateTagDto = z.infer<typeof updateTagSchema>['body'];
export type GetTagsDto = z.infer<typeof getTagsSchema>['query'];
export type WriteTagDataDto = z.infer<typeof writeTagDataSchema>['body'];
export type GetUnassignedTagsSchema = z.infer<typeof getUnassignedTagsSchema>['query'];
