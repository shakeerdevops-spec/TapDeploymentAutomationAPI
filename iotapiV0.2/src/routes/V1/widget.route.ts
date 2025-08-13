import {
  createAndUpdateWidgetSchema,
  createWidgetsSchema,
  getWidgetsByDashboardIdSchema,
  getWidgetsByIdSchema,
  getWidgetsSchema,
} from '@src/validators';

import { WidgetController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const widgetController = new WidgetController();

/**
 * @swagger
 *  /widget:
 *   post:
 *     summary: Create a new widget
 *     description: This endpoint creates a new widget.
 *     tags:
 *       - widget
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/createWidgetsSchema'
 *     responses:
 *       201:
 *         description: widget created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createWidgetsSchema), widgetController.createWidgets);

/**
 * @swagger
 *  /widgets:
 *   post:
 *     summary: Get widgets list
 *     description: This endpoint Gets all widgets list
 *     tags:
 *       - widgets
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getWidgetsSchema'
 *     responses:
 *       201:
 *         description: widgets list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/', validateRequest(getWidgetsSchema), widgetController.getWidgets);

/**
 * @swagger
 *  /widget:
 *   post:
 *     summary: Get widget details by Id
 *     description: This endpoint gets widget details by Id
 *     tags:
 *       - Widgets
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getWidgetsSchema'
 *     responses:
 *       201:
 *         description: Widgets details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:id', validateRequest(getWidgetsByIdSchema), widgetController.getWidgetById);

/**
 * @swagger
 *  /widget:
 *   post:
 *     summary: Get widget details by dashboardId
 *     description: This endpoint gets widget details by dashboardId
 *     tags:
 *       - Widgets
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getWidgetsSchema'
 *     responses:
 *       201:
 *         description: Widgets details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get(
  '/by-dashboard/:dashboardId',
  validateRequest(getWidgetsByDashboardIdSchema),
  widgetController.getWidgetsByDashboardId,
);

/**
 * @swagger
 *  /widget:
 *   post:
 *     summary: Create and update and delete widgets
 *     description: This endpoint create,update and remove
 *     tags:
 *       - Widgets
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/createAndUpdateSchema'
 *     responses:
 *       201:
 *         description: Widgets create ,update and remove successfully
 *       400:
 *         description: Invalid input
 */
router.post('/updateAll', validateRequest(createAndUpdateWidgetSchema), widgetController.createAndUpdateWidget);

export default router;
