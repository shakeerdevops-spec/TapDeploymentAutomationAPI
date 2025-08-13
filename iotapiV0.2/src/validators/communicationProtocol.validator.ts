import { COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM, VALIDATION_MESSAGES } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createCommunicationProtocolSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: VALIDATION_MESSAGES.NAME_REQUIRED }),
    ipAddress: z.boolean({ required_error: VALIDATION_MESSAGES.IP_ADDRESS }),
    registerNumber: z.boolean({ required_error: VALIDATION_MESSAGES.REGISTER_NUMBER }),
    unitId: z.boolean({ required_error: VALIDATION_MESSAGES.UNIT_ID }),
    baudRate: z.boolean({ required_error: VALIDATION_MESSAGES.BAUD_RATE }),
  }),
});
export const updateCommunicationProtocolSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      name: z.string().min(1).optional(),
      ipAddress: z.boolean().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
      registerNumber: z.boolean().optional(),
      unitId: z.boolean().optional(),
      baudRate: z.boolean().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});
export const getCommunicationProtocolsSchema = z.object({
  query: z.object({
    name: z.string().min(1).optional(),
    ipAddress: z.boolean().optional(),
    unitId: z.boolean().optional(),
    baudRate: z.boolean().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
    registerNumber: z.boolean().optional(),
    sortBy: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
  }),
});

export const getCommunicationProtocolSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});
export const deleteCommunicationProtocolSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreateCommunicationProtocolDto = z.infer<typeof createCommunicationProtocolSchema>['body'];
export type UpdateCommunicationProtocolDto = z.infer<typeof updateCommunicationProtocolSchema>['body'];
export type GetCommunicationProtocolsDto = z.infer<typeof getCommunicationProtocolsSchema>['query'];
