import { createMachineSchema, deleteMachineSchema, getMachinesSchema, updateMachineSchema } from '@src/validators';

import { MachineController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const machineController = new MachineController();
/**
 * @swagger
 * /machine:
 *   post:
 *     summary: Create a new machine
 *     description: This endpoint creates a new machine.
 *     tags:
 *       - machine
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateMachine'
 *     responses:
 *       201:
 *         description: machine created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createMachineSchema), machineController.createMachine);

/**
 *
 * @swagger
 * /machine:
 *   get:
 *     summary: Get machine
 *     description: Retrieve a list of all machine.
 *     tags:
 *       - machine
 *     responses:
 *       200:
 *         description: A list of machine
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Machine'
 *       404:
 *         description: No machine found
 */
router.get('/', machineController.getMachine);

/**
 *
 * @swagger
 * /machine/{MachineId}:
 *   get:
 *     summary: Get machine
 *     description: Retrieve a list of  machine by id.
 *     tags:
 *       - machine
 *     responses:
 *       200:
 *         description: A list of machine
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/machine'
 *       404:
 *         description: No machine found
 */
router.get('/:id', validateRequest(getMachinesSchema), machineController.getMachineById);

/**
 * @swagger
 * /machine/{MachineId}:
 *   put:
 *     summary: Update a machine
 *     description: Update the details of an existing machine by ID.
 *     tags:
 *       - machine
 *     parameters:
 *       - in: path
 *         name: MachineId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the machine to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateTagDataType'
 *     responses:
 *       200:
 *         description: machine updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: machine not found
 */
router.put('/:id', validateRequest(updateMachineSchema), machineController.updateMachine);

/**
 * @swagger
 * /machine/{MachineId}:
 *   InActive:
 *     summary: InActive a machine
 *    description: Set the status of an existing machine to inactive by its ID.
 *     tags:
 *       - machine
 *     parameters:
 *       - in: path
 *         name: MachineId
 *         schema:
 *             type: string
 *         required: true
 *         description: The ID of the machine to InActive
 *     responses:
 *       200:
 *         description: machine InActive successfully
 *       404:
 *         description: machine not found
 *      500:
 *       description: Internal server error
 */
router.delete('/:id', validateRequest(deleteMachineSchema), machineController.deleteMachine);

export default router;
