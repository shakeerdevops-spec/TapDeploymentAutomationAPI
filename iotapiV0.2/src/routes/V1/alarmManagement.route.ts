import {
  createAlarmManagementSchema,
  deleteAlarmManagementSchema,
  getAlarmManagementSchema,
  getAlarmManagementsSchema,
  getAlarmRecipientsSchema,
  updateAlarmManagementSchema,
} from '@src/validators';

import { AlarmManagementController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const alarmManagementController = new AlarmManagementController();

/**
 * @swagger
 * /alarmManagement:
 *   post:
 *     summary: Create a new alarmManagement
 *     description: This endpoint creates a new alarmManagement.
 *     alarmManagements:
 *       - alarmManagement
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/alarmManagement'
 *     responses:
 *       201:
 *         description: Process alarmManagement  created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createAlarmManagementSchema), alarmManagementController.createAlarmManagement);

/**
 *
 * @swagger
 * /alarmManagement:
 *   get:
 *     summary: Get alarmManagements
 *     description: Retrieve a list of all alarmManagements.
 *     alarmManagements:
 *       - alarmManagements
 *     responses:
 *       200:
 *         description: A list of alarmManagements
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/alarmManagement'
 *       404:
 *         description: No process alarmManagement  found
 */
router.get('/', validateRequest(getAlarmManagementsSchema), alarmManagementController.getAlarmManagement);

/**
 * @swagger
 * /alarmManagement/recipients:
 *   get:
 *     summary: Get alarm recipients list
 *     description: Retrieve a list of alarm recipients based on specified criteria.
 *     parameters:
 *       - in: query
 *         name: notificationTypeId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the notification type
 *     responses:
 *       200:
 *         description: A list of alarm recipients
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *       400:
 *         description: Invalid input
 */
router.get('/recipients', validateRequest(getAlarmRecipientsSchema), alarmManagementController.getAlarmRecipientsList);

/**
 *
 * @swagger
 * /alarmManagement/{alarmManagementId}:
 *   get:
 *     summary: Get alarmManagements
 *     description: Retrieve a list of  alarmManagement  by id.
 *     alarmManagements:
 *       - alarmManagement
 *     responses:
 *       200:
 *         description: A list of alarmManagement
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/alarmManagement'
 *       404:
 *         description: No alarmManagement type found
 */
router.get('/:id', validateRequest(getAlarmManagementSchema), alarmManagementController.getAlarmManagementById);

/**
 * @swagger
 * /alarmManagement/{alarmManagementId}:
 *   put:
 *     summary: Update a alarmManagement
 *     description: Update the details of an existing alarmManagement  by ID.
 *     alarmManagements:
 *       - alarmManagement
 *     parameters:
 *       - in: path
 *         name:alarmManagementId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the alarmManagement   to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateAlarmManagement'
 *     responses:
 *       200:
 *         description: alarmManagement  updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: alarmManagement not found
 */
router.put('/:id', validateRequest(updateAlarmManagementSchema), alarmManagementController.updateAlarmManagement);

/**
 * @swagger
 * /alarmManagement/{alarmManagementId}:
 *   InActive:
 *     summary: InActive a process alarmManagement
 *     description: InActive an existing alarmManagement  by ID.
 *     alarmManagements:
 *       - alarmManagement
 *     parameters:
 *       - in: path
 *         name: alarmManagementId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the alarmManagement  to InActive
 *     responses:
 *       200:
 *         description: alarmManagement  InActive successfully
 *       404:
 *         description: alarmManagement  not found
 */
router.delete('/:id', validateRequest(deleteAlarmManagementSchema), alarmManagementController.deleteAlarmManagement);

export default router;
