import {
  createReportsConfigSchema,
  deleteReportsConfigSchema,
  getReportConfigSchema,
  getReportsConfigSchema,
  updateReportsConfigSchema,
} from '@src/validators';

import { ReportsConfigController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const reportsConfigController = new ReportsConfigController();

/**
 * @swagger
 * /reportsConfig:
 *   post:
 *     summary: Create a new reportsConfig
 *     description: This endpoint creates a new reportsConfig.
 *     reportsConfigs:
 *       - reportsConfig
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/reportsConfig'
 *     responses:
 *       201:
 *         description: Process reportsConfig  created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createReportsConfigSchema), reportsConfigController.createReportsConfig);

/**
 *
 * @swagger
 * /reportsConfig:
 *   get:
 *     summary: Get reportsConfigs
 *     description: Retrieve a list of all reportsConfigs.
 *     reportsConfigs:
 *       - reportsConfigs
 *     responses:
 *       200:
 *         description: A list of reportsConfigs
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/reportsConfig'
 *       404:
 *         description: No process reportsConfig  found
 */
router.get('/', validateRequest(getReportsConfigSchema), reportsConfigController.getReportsConfig);

/**
 *
 * @swagger
 * /reportsConfig/{reportsConfigId}:
 *   get:
 *     summary: Get reportsConfigs
 *     description: Retrieve a list of  reportsConfig  by id.
 *     reportsConfigs:
 *       - reportsConfig
 *     responses:
 *       200:
 *         description: A list of reportsConfig
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/reportsConfig'
 *       404:
 *         description: No reportsConfig type found
 */
router.get('/:id', validateRequest(getReportConfigSchema), reportsConfigController.getReportsConfigById);

/**
 * @swagger
 * /reportsConfig/{reportsConfigId}:
 *   put:
 *     summary: Update a reportsConfig
 *     description: Update the details of an existing reportsConfig  by ID.
 *     reportsConfigs:
 *       - reportsConfig
 *     parameters:
 *       - in: path
 *         name:reportsConfigId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the reportsConfig   to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdatereportsConfig'
 *     responses:
 *       200:
 *         description: reportsConfig  updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: reportsConfig not found
 */
router.put('/:id', validateRequest(updateReportsConfigSchema), reportsConfigController.updateReportsConfig);

/**
 * @swagger
 * /reportsConfig/{reportsConfigId}:
 *   InActive:
 *     summary: InActive a process reportsConfig
 *     description: InActive an existing reportsConfig  by ID.
 *     reportsConfigs:
 *       - reportsConfig
 *     parameters:
 *       - in: path
 *         name: reportsConfigId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the reportsConfig  to InActive
 *     responses:
 *       200:
 *         description: reportsConfig  InActive successfully
 *       404:
 *         description: reportsConfig  not found
 */
router.delete('/:id', validateRequest(deleteReportsConfigSchema), reportsConfigController.deleteReportsConfig);

export default router;
