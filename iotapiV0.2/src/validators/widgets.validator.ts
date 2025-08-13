import { COMMON_VALIDATION_MESSAGES } from '@src/constants';
import { objectId } from './common.validator';
import { z } from 'zod';

export const createWidgetsSchema = z.object({
  body: z.array(
    z.object({
      i: z.string(),
      x: z.number(),
      y: z.number(),
      w: z.number(),
      h: z.number(),
      minW: z.number().optional(),
      maxW: z.number().optional(),
      minH: z.number().optional(),
      maxH: z.number().optional(),
      static: z.boolean().optional(),
      isDraggable: z.boolean().optional(),
      isResizable: z.boolean().optional(),
      moved: z.boolean().optional(),
      dashboardId: objectId.optional(),
      status: z.string().optional(),
      clientId: objectId.optional(),
      title: z.string().optional(),
      type: z.string().optional(),
    }),
  ),
});

export const getWidgetsSchema = z.object({
  query: z.object({
    i: z.string().optional(),
    x: z.number().optional(),
    y: z.number().optional(),
    w: z.number().optional(),
    h: z.number().optional(),
    minW: z.number().optional(),
    maxW: z.number().optional(),
    minH: z.number().optional(),
    maxH: z.number().optional(),
    static: z.boolean().optional(),
    isDraggable: z.boolean().optional(),
    isResizable: z.boolean().optional(),
    moved: z.boolean().optional(),
    dashboardId: objectId.optional(),
    status: z.string().optional(),
    clientId: objectId.optional(),
    title: z.string().optional(),
    type: z.string().optional(),
  }),
});

export const getWidgetsByDashboardIdSchema = z.object({
  params: z.object({
    dashboardId: objectId,
  }),
});
export const getWidgetsByIdSchema = z.object({
  params: z.object({
    id: objectId,
  }),
});

const objType = z.object({
  id: objectId.optional(),
  i: z.string(),
  x: z.number(),
  y: z.number(),
  w: z.number(),
  h: z.number(),
  minW: z.number().optional(),
  maxW: z.number().optional(),
  minH: z.number().optional(),
  maxH: z.number().optional(),
  static: z.boolean().optional(),
  isDraggable: z.boolean().optional(),
  isResizable: z.boolean().optional(),
  moved: z.boolean().optional(),
  dashboardId: objectId.optional(),
  status: z.string().optional(),
  clientId: objectId.optional(),
  title: z.string().optional(),
  type: z.string().optional(),
});

export const createAndUpdateWidgetSchema = z.object({
  body: z
    .object({
      newWidgets: z.array(objType).optional(),
      updateWidgets: z.array(objType).optional(),
      removeWidgets: z.array(objType).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: COMMON_VALIDATION_MESSAGES.REQUIRE_UPDATE_FIELDS,
    }),
});

export type CreateWidgetDto = z.infer<typeof createWidgetsSchema>['body'];
export type GetWidgetsDataDto = z.infer<typeof getWidgetsSchema>['query'];
export type GetWidgetsByDashboardIdDto = z.infer<typeof getWidgetsByDashboardIdSchema>['params'];
export type GetWidgetsByIdDto = z.infer<typeof getWidgetsByIdSchema>['params'];
export type CreateAndUpdateDTO = z.infer<typeof createAndUpdateWidgetSchema>['body'];
