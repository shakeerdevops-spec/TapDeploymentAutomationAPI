import {
  createCommunicationProtocolSchema,
  deleteCommunicationProtocolSchema,
  getCommunicationProtocolSchema,
  updateCommunicationProtocolSchema,
} from '@src/validators';

import { CommunicationProtocolController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const communicationProtocolController = new CommunicationProtocolController();
/**
 * @swagger
 * /communicationProtocol:
 *   post:
 *     summary: Create a new communication protocol
 *     description: This endpoint creates a new communication protocol.
 *     tags:
 *       - Communication Protocols
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCommunicationProtocol'
 *     responses:
 *       201:
 *         description: Communication protocol created successfully
 *       400:
 *         description: Invalid input
 */
router.post(
  '/',
  validateRequest(createCommunicationProtocolSchema),
  communicationProtocolController.createCommunicationProtocol,
);

/**
 *
 * @swagger
 * /communicationProtocol:
 *   get:
 *     summary: Get communication protocols
 *     description: Retrieve a list of all communication protocols.
 *     tags:
 *       - Communication Protocols
 *     responses:
 *       200:
 *         description: A list of communication protocols
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/CommunicationProtocol'
 *       404:
 *         description: No communication protocols found
 */
router.get('/', communicationProtocolController.getCommunicationProtocol);

/**
 *
 * @swagger
 * /communicationProtocol/{protocolId}:
 *   get:
 *     summary: Get communication protocols
 *     description: Retrieve a list of  communication protocols by id.
 *     tags:
 *       - Communication Protocols
 *     responses:
 *       200:
 *         description: A list of communication protocols
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/CommunicationProtocol'
 *       404:
 *         description: No communication protocols found
 */
router.get(
  '/:id',
  validateRequest(getCommunicationProtocolSchema),
  communicationProtocolController.getCommunicationProtocolById,
);

/**
 * @swagger
 * /communicationProtocol/{protocolId}:
 *   put:
 *     summary: Update a communication protocol
 *     description: Update the details of an existing communication protocol by ID.
 *     tags:
 *       - Communication Protocols
 *     parameters:
 *       - in: path
 *         name: protocolId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the communication protocol to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateCommunicationProtocol'
 *     responses:
 *       200:
 *         description: Communication protocol updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Communication protocol not found
 */
router.put(
  '/:id',
  validateRequest(updateCommunicationProtocolSchema),
  communicationProtocolController.updateCommunicationProtocol,
);

/**
 * @swagger
 * /communicationProtocol/{protocolId}:
 *   InActive:
 *     summary: InActive a communication protocol
 *     description: InActive an existing communication protocol by ID.
 *     tags:
 *       - Communication Protocols
 *     parameters:
 *       - in: path
 *         name: protocolId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the communication protocol to InActive
 *     responses:
 *       200:
 *         description: Communication protocol InActive successfully
 *       404:
 *         description: Communication protocol not found
 */
router.delete(
  '/:id',
  validateRequest(deleteCommunicationProtocolSchema),
  communicationProtocolController.deleteCommunicationProtocol,
);

export default router;
