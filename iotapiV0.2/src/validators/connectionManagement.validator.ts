import { COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createConnectionManagementSchema = z.object({
  body: z.object({
    deviceId: objectId,
    communicationProtocolId: objectId,
    gatewayId: objectId,
    port: z.number().optional(),
    ipAddress: z.string().optional(),
    registerNumber: z.number().optional(),
    unitId: z.number().optional(),
    baudRate: z.number().optional(),
  }),
});

export const updateConnectionManagementSchema = z.object({
  params: z.object({
    id: objectId,
  }),
  body: z
    .object({
      port: z.number().optional(),
      ipAddress: z.string().optional(),
      registerNumber: z.number().optional(),
      unitId: z.string().optional(),
      baudRate: z.number().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
      isConnected: z.boolean().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const getConnectionManagementsSchema = z.object({
  query: z.object({
    deviceId: z.string().optional(),
    communicationProtocolId: z.string().optional(),
    gatewayId: objectId.optional(),
    port: z.number().optional(),
    ipAddress: z.string().optional(),
    registerNumber: z.number().optional(),
    unitId: z.number().optional(),
    baudRate: z.number().optional(),
    sortBy: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getConnectionManagementSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export const testConnectionSchema = z.object({
  query: z.object({
    id: objectId,
  }),
});

export const deleteConnectionManagementSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

export type CreateConnectionManagementDto = z.infer<typeof createConnectionManagementSchema>['body'];
export type UpdateConnectionManagementDto = z.infer<typeof updateConnectionManagementSchema>['body'];
export type GetConnectionManagementsDto = z.infer<typeof getConnectionManagementsSchema>['query'];
export type TestConnectionDto = z.infer<typeof testConnectionSchema>['query'];
