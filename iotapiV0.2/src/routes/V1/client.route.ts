import {
  createClientSchema,
  deleteClientSchema,
  getClientSchema,
  getClientsSchema,
  updateClientSchema,
} from '@src/validators';

import { ClientController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const clientController = new ClientController();

/**
 * @swagger
 *  /client:
 *   post:
 *     summary: Create a new client
 *     description: This endpoint creates a new client.
 *     tags:
 *       - Clients
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateClient'
 *     responses:
 *       201:
 *         description: Client created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createClientSchema), clientController.createClient);

/**
 * @swagger
 *  /clients:
 *   post:
 *     summary: Get clients list
 *     description: This endpoint Gets all clients list
 *     tags:
 *       - Clients
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getClientsSchema'
 *     responses:
 *       201:
 *         description: Clients list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/', validateRequest(getClientsSchema), clientController.getClients);

/**
 * @swagger
 *  /clients:
 *   post:
 *     summary: Get client details by clientId
 *     description: This endpoint gets client details by clientId
 *     tags:
 *       - Clients
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getClientSchema'
 *     responses:
 *       201:
 *         description: Clients details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:clientId', validateRequest(getClientSchema), clientController.getClientById);

/**
 * @swagger
 *  /clients:
 *   post:
 *     summary: Update client by clientId
 *     description: This endpoint updates client details by clientId
 *     tags:
 *       - Clients
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updateClientSchema'
 *     responses:
 *       201:
 *         description: Client updated successfully
 *       400:
 *         description: Invalid input
 */
router.put('/:clientId', validateRequest(updateClientSchema), clientController.updateClient);

/**
 * @swagger
 *  /clients:
 *   post:
 *     summary: Delete client by clientId
 *     description: This endpoint deletes client by clientId
 *     tags:
 *       - Clients
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/deleteClientSchema'
 *     responses:
 *       201:
 *         description: Client deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/:clientId', validateRequest(deleteClientSchema), clientController.deleteClient);

export default router;
