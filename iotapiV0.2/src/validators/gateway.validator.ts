import { COMMON_VALIDATION_MESSAGES, GATEWAY_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createGatewaySchema = z.object({
  body: z.object({
    name: z.string().min(1, { message: GATEWAY_VALIDATION_MESSAGES.GATEWAY_NAME }),
    gatewayKey: z.string().refine((value) => /^[A-Z]{1}[A-Z0-9]{15}$/.test(value ?? ''), {
      message: GATEWAY_VALIDATION_MESSAGES.GATEWAY_KEY,
    }),
    clientId: objectId,
  }),
});

export const configureGatewaySchema = z.object({
  body: z.object({
    gatewayId: objectId,
    gatewayKey: z.string(),
    clientId: objectId,
  }),
});

export const getGatewaysSchema = z.object({
  body: z.object({
    searchValue: z.string().optional(),
    name: z.string().optional(),
    clientId: z.string().optional(),
    gatewayKey: z.string().optional(),
    isConfigured: z.boolean().optional(),
    isActive: z.boolean().optional(),
    sortBy: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
  }),
});

export const getGatewaySchema = z.object({
  params: z.object({
    gatewayId: objectId,
  }),
});

export const updateGatewaySchema = z.object({
  params: z.object({
    gatewayId: objectId,
  }),
  body: z
    .object({
      name: z.string().optional(),
      code: z.string().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
      gatewayKey: z.string().optional(),
      isConfigured: z.boolean().optional(),
      isActive: z.boolean().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const deleteGatewaySchema = z.object({
  params: z.object({
    gatewayId: objectId,
  }),
});

export type CreateGatewayDto = z.infer<typeof createGatewaySchema>['body'];
export type UpdateGatewayDto = z.infer<typeof updateGatewaySchema>['body'];
export type GetGatewaysDto = z.infer<typeof getGatewaysSchema>['body'];
export type ConfigGatewayDto = z.infer<typeof configureGatewaySchema>['body'];
