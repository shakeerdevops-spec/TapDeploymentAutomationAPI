import { COMMON_VALIDATION_MESSAGES, DEVICE_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createDeviceSchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: DEVICE_VALIDATION_MESSAGES.NAME }),
    clientId: objectId,
    ipAddress: z.string().min(1, { message: DEVICE_VALIDATION_MESSAGES.IP_ADDRESS }),
  }),
});

export const getDevicesSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    clientId: z.string().optional(),
    isConnected: z.boolean().optional(),
    search: z.string().optional(),
    sortBy: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getDeviceSchema = z.object({
  params: z.object({
    deviceId: objectId,
  }),
});

export const updateDeviceSchema = z.object({
  params: z.object({
    deviceId: objectId,
  }),
  body: z
    .object({
      name: z.string().optional(),
      ipAddress: z.string().optional(),
      isConnected: z.boolean().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const deleteDeviceSchema = z.object({
  params: z.object({
    deviceId: objectId,
  }),
});

export type CreateDeviceDto = z.infer<typeof createDeviceSchema>['body'];
export type UpdateDeviceDto = z.infer<typeof updateDeviceSchema>['body'];
export type GetDevicesDto = z.infer<typeof getDevicesSchema>['body'];
