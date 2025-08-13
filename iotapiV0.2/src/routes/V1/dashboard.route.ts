import {
  createDashboardSchema,
  deleteDashboardSchema,
  getDashboardSchema,
  getDashboardsSchema,
  updateDashboardSchema,
} from '@src/validators';

import { DashboardController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const dashboardController = new DashboardController();

/**
 * @swagger
 *  /dashboard:
 *   post:
 *     summary: Create a new dashboard
 *     description: This endpoint creates a new dashboard.
 *     dashboard:
 *       - Dashboards
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateDashboard'
 *     responses:
 *       201:
 *         description: Dashboard created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createDashboardSchema), dashboardController.createDashboard);

/**
 * @swagger
 *  /dashboard:
 *   post:
 *     summary: Get dashboard list
 *     description: This endpoint Gets all dashboard list
 *     dashboard:
 *       - Dashboards
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getDashboardsSchema'
 *     responses:
 *       201:
 *         description: Dashboards list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/', validateRequest(getDashboardsSchema), dashboardController.getDashboard);

/**
 * @swagger
 *  /dashboard:
 *   post:
 *     summary: Get dashboard details by dashboardId
 *     description: This endpoint gets dashboard details by dashboardId
 *     dashboard:
 *       - Dashboards
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getDashboardSchema'
 *     responses:
 *       201:
 *         description: Dashboards details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:dashboardId', validateRequest(getDashboardSchema), dashboardController.getDashboardById);

/**
 * @swagger
 *  /dashboard:
 *   post:
 *     summary: Update dashboard by dashboardId
 *     description: This endpoint updates dashboard details by dashboardId
 *     dashboard:
 *       - Dashboards
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updateDashboardSchema'
 *     responses:
 *       201:
 *         description: Dashboard updated successfully
 *       400:
 *         description: Invalid input
 */
router.put('/:dashboardId', validateRequest(updateDashboardSchema), dashboardController.updateDashboard);

/**
 * @swagger
 *  /dashboard:
 *   post:
 *     summary: Delete dashboard by dashboardId
 *     description: This endpoint deletes dashboard by dashboardId
 *     dashboard:
 *       - Dashboards
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/deleteDashboardSchema'
 *     responses:
 *       201:
 *         description: Dashboard deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/:dashboardId', validateRequest(deleteDashboardSchema), dashboardController.deleteDashboard);

export default router;
