import { createRegisterTypeSchema, deleteRegisterTypeSchema, updateRegisterTypeSchema } from '@src/validators';

import { RegisterTypeController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const registerTypeController = new RegisterTypeController();

/**
 * @swagger
 * /registerType:
 *   post:
 *     summary: Create a new registerType
 *     description: This endpoint creates a new registerType.
 *     tags:
 *       - registerType
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateRegisterType'
 *     responses:
 *       201:
 *         description: registerType created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createRegisterTypeSchema), registerTypeController.createRegisterType);

/**
 *
 * @swagger
 * /communicationProtocol:
 *   get:
 *     summary: Get registerTypes
 *     description: Retrieve a list of all registerTypes.
 *     tags:
 *       - registerTypes
 *     responses:
 *       200:
 *         description: A list of registerTypes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/RegisterType'
 *       404:
 *         description: No registerTypes found
 */
router.get('/', registerTypeController.getRegisterTypes);

/**
 * @swagger
 * /registerType/{id}:
 *   put:
 *     summary: Update a registerType
 *     description: Update the details of an existing registerType by ID.
 *     tags:
 *       - registerType
 *     parameters:
 *       - in: path
 *         name: protocolId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the registerType to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateRegisterType'
 *     responses:
 *       200:
 *         description: registerType updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: registerType not found
 */
router.put('/:id', validateRequest(updateRegisterTypeSchema), registerTypeController.updateRegisterType);

/**
 * @swagger
 * /registerType/{id}:
 *   InActive:
 *     summary: InActive a registerType
 *     description: InActive an existing registerType by ID.
 *     tags:
 *       - registerType
 *     parameters:
 *       - in: path
 *         name: protocolId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the registerType to InActive
 *     responses:
 *       200:
 *         description: registerType InActive successfully
 *       404:
 *         description: registerType not found
 */
router.delete('/:id', validateRequest(deleteRegisterTypeSchema), registerTypeController.deleteRegisterType);

export default router;
