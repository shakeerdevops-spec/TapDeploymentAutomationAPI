import {
  createConnectionManagementSchema,
  deleteConnectionManagementSchema,
  getConnectionManagementSchema,
  getConnectionManagementsSchema,
  testConnectionSchema,
  updateConnectionManagementSchema,
} from '@src/validators';

import { ConnectionManagementController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const connectionManagementController = new ConnectionManagementController();

/**
 * @swagger
 * /connectionManagement:
 *   post:
 *     summary: Create a new connectionManagement
 *     description: This endpoint creates a new connectionManagement.
 *     connectionManagements:
 *       - connectionManagement
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/connectionManagement'
 *     responses:
 *       201:
 *         description: Process connectionManagement  created successfully
 *       400:
 *         description: Invalid input
 */
router.post(
  '/',
  validateRequest(createConnectionManagementSchema),
  connectionManagementController.createConnectionManagement,
);

/**
 *
 * @swagger
 * /connectionManagement:
 *   get:
 *     summary: Get connectionManagements
 *     description: Retrieve a list of all connectionManagements.
 *     connectionManagements:
 *       - connectionManagements
 *     responses:
 *       200:
 *         description: A list of connectionManagements
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/connectionManagement'
 *       404:
 *         description: No process connectionManagement  found
 */
router.get(
  '/',
  validateRequest(getConnectionManagementsSchema),
  connectionManagementController.getConnectionManagement,
);

/**
 *
 * @swagger
 * /connectionManagement:
 *   get:
 *     summary: test connection status
 *     description: Test gateway and device connection.
 *     connectionManagements:
 *       - connectionManagements
 *     responses:
 *       200:
 *         description: connection successful
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/testConnectionSchema'
 *       400:
 *         description: connection failed
 */
router.get('/testConnection', validateRequest(testConnectionSchema), connectionManagementController.testConnection);

/**
 *
 * @swagger
 * /connectionManagement/{connectionManagementId}:
 *   get:
 *     summary: Get connectionManagements
 *     description: Retrieve a list of  connectionManagement  by id.
 *     connectionManagements:
 *       - connectionManagement
 *     responses:
 *       200:
 *         description: A list of connectionManagement
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/connectionManagement'
 *       404:
 *         description: No connectionManagement type found
 */
router.get(
  '/:id',
  validateRequest(getConnectionManagementSchema),
  connectionManagementController.getConnectionManagementById,
);

/**
 * @swagger
 * /connectionManagement/{connectionManagementId}:
 *   put:
 *     summary: Update a connectionManagement
 *     description: Update the details of an existing connectionManagement  by ID.
 *     connectionManagements:
 *       - connectionManagement
 *     parameters:
 *       - in: path
 *         name:connectionManagementId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the connectionManagement   to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateconnectionManagement'
 *     responses:
 *       200:
 *         description: connectionManagement  updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: connectionManagement not found
 */
router.put(
  '/:id',
  validateRequest(updateConnectionManagementSchema),
  connectionManagementController.updateConnectionManagement,
);

/**
 * @swagger
 * /connectionManagement/{connectionManagementId}:
 *   InActive:
 *     summary: InActive a process connectionManagement
 *     description: InActive an existing connectionManagement  by ID.
 *     connectionManagements:
 *       - connectionManagement
 *     parameters:
 *       - in: path
 *         name: connectionManagementId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the connectionManagement  to InActive
 *     responses:
 *       200:
 *         description: connectionManagement  InActive successfully
 *       404:
 *         description: connectionManagement  not found
 */
router.delete(
  '/:id',
  validateRequest(deleteConnectionManagementSchema),
  connectionManagementController.deleteConnectionManagement,
);

export default router;
