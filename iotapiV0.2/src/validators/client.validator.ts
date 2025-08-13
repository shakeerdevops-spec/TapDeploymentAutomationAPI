import { CLIENT_VALIDATION_MESSAGES, COMMON_VALIDATION_MESSAGES, STATUS_TYPE_ENUM } from '@src/constants';

import { objectId } from './common.validator';
import { z } from 'zod';

export const createClientSchema = z.object({
  body: z.object({
    clientName: z.string().min(1, { message: CLIENT_VALIDATION_MESSAGES.CLIENT_NAME }),
    companyName: z.string().min(1, { message: CLIENT_VALIDATION_MESSAGES.CUSTOMER_NAME }),
    mobileNumber: z.string().min(1, { message: CLIENT_VALIDATION_MESSAGES.MOBILE_NUMBER }),
    email: z.string().email({ message: CLIENT_VALIDATION_MESSAGES.EMAIL }),
    website: z.string().min(6, { message: CLIENT_VALIDATION_MESSAGES.WEBSITE }),
    address: z.string().min(6, { message: CLIENT_VALIDATION_MESSAGES.ADDRESS }),
  }),
});

export const getClientsSchema = z.object({
  query: z.object({
    clientName: z.string().optional(),
    companyName: z.string().optional(),
    mobileNumber: z.string().optional(),
    email: z.string().optional(),
    status: z.enum(STATUS_TYPE_ENUM).optional(),
    sortBy: z.string().optional(),
    limit: z.number().int().optional(),
    page: z.number().int().optional(),
  }),
});

export const getClientSchema = z.object({
  params: z.object({
    clientId: objectId,
  }),
});

export const updateClientSchema = z.object({
  params: z.object({
    clientId: objectId,
  }),
  body: z
    .object({
      clientName: z.string().optional(),
      companyName: z.string().optional(),
      mobileNumber: z.string().optional(),
      email: z.string().email().optional(),
      website: z.string().optional(),
      address: z.string().optional(),
      status: z.enum(STATUS_TYPE_ENUM).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export const deleteClientSchema = z.object({
  params: z.object({
    clientId: objectId,
  }),
});

export type CreateClientDto = z.infer<typeof createClientSchema>['body'];
export type UpdateClientDto = z.infer<typeof updateClientSchema>['body'];
export type GetClientsDto = z.infer<typeof getClientsSchema>['query'];
