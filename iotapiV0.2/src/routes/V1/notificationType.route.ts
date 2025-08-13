import {
  createNotificationTypeSchema,
  deleteNotificationTypeSchema,
  getNotificationTypeSchema,
  getNotificationTypesSchema,
  updateNotificationTypeSchema,
} from '@src/validators';

import { NotificationTypeController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const notificationTypeController = new NotificationTypeController();

/**
 * @swagger
 * /notificationType:
 *   post:
 *     summary: Create a new notificationType
 *     description: This endpoint creates a new notificationType.
 *     notificationType:
 *       - notificationType
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/notificationType'
 *     responses:
 *       201:
 *         description: Process notificationType  created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createNotificationTypeSchema), notificationTypeController.createNotificationType);

/**
 *
 * @swagger
 * /notificationType:
 *   get:
 *     summary: Get notificationType
 *     description: Retrieve a list of all notificationType.
 *     notificationType:
 *       - notificationType
 *     responses:
 *       200:
 *         description: A list of notificationType
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/notificationType'
 *       404:
 *         description: No process notificationType  found
 */
router.get('/', validateRequest(getNotificationTypesSchema), notificationTypeController.getNotificationType);

/**
 *
 * @swagger
 * /notificationType/{notificationTypeId}:
 *   get:
 *     summary: Get notificationType
 *     description: Retrieve a list of  notificationType  by id.
 *     notificationType:
 *       - notificationType
 *     responses:
 *       200:
 *         description: A list of notificationType
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/notificationType'
 *       404:
 *         description: No notificationType type found
 */
router.get('/:id', validateRequest(getNotificationTypeSchema), notificationTypeController.getNotificationTypeById);

/**
 * @swagger
 * /notificationType/{notificationTypeId}:
 *   put:
 *     summary: Update a notificationType
 *     description: Update the details of an existing notificationType  by ID.
 *     notificationType:
 *       - notificationType
 *     parameters:
 *       - in: path
 *         name:notificationTypeId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the notificationType   to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdatenotificationType'
 *     responses:
 *       200:
 *         description: notificationType  updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: notificationType not found
 */
router.put('/:id', validateRequest(updateNotificationTypeSchema), notificationTypeController.updateNotificationType);

/**
 * @swagger
 * /notificationType/{notificationTypeId}:
 *   InActive:
 *     summary: InActive a process notificationType
 *     description: InActive an existing notificationType  by ID.
 *     notificationType:
 *       - notificationType
 *     parameters:
 *       - in: path
 *         name: notificationTypeId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the notificationType  to InActive
 *     responses:
 *       200:
 *         description: notificationType  InActive successfully
 *       404:
 *         description: notificationType  not found
 */
router.delete('/:id', validateRequest(deleteNotificationTypeSchema), notificationTypeController.deleteNotificationType);

export default router;
