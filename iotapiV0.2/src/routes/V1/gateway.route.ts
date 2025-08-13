import {
  configureGatewaySchema,
  createGatewaySchema,
  deleteGatewaySchema,
  getGatewaySchema,
  getGatewaysSchema,
  updateGatewaySchema,
} from '@src/validators';

import { GatewayController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const gatewayController = new GatewayController();

/**
 * @swagger
 *  /gateway:
 *   post:
 *     summary: Create a new gateway
 *     description: This endpoint creates a new gateway.
 *     tags:
 *       - Gateways
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateGateway'
 *     responses:
 *       201:
 *         description: Gateway created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createGatewaySchema), gatewayController.createGateway);

/**
 * @swagger
 *  /gateway:
 *   post:
 *     summary: configure gateway
 *     description: This endpoint configures gateway.
 *     tags:
 *       - Gateways
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ConfigureGateway'
 *     responses:
 *       201:
 *         description: Gateway configured successfully
 *       400:
 *         description: configuration failed
 */
router.post('/config', validateRequest(configureGatewaySchema), gatewayController.configureGateway);

/**
 * @swagger
 *  /gateway:
 *   post:
 *     summary: Get gateways list
 *     description: This endpoint Gets all gateways list
 *     tags:
 *       - Gateways
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getGatewaysSchema'
 *     responses:
 *       201:
 *         description: Gateways list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.post('/list', validateRequest(getGatewaysSchema), gatewayController.getClientGateways);

/**
 * @swagger
 *  /gateway:
 *   post:
 *     summary: Get gateway details by gatewayId
 *     description: This endpoint gets gateway details by gatewayId
 *     tags:
 *       - Gateways
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getGatewaySchema'
 *     responses:
 *       201:
 *         description: Gateways details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:gatewayId', validateRequest(getGatewaySchema), gatewayController.getGatewayById);

/**
 * @swagger
 *  /gateway:
 *   post:
 *     summary: Update gateway by gatewayId
 *     description: This endpoint updates gateway details by gatewayId
 *     tags:
 *       - Gateways
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updateGatewaySchema'
 *     responses:
 *       201:
 *         description: Gateway updated successfully
 *       400:
 *         description: Invalid input
 */
router.put('/:gatewayId', validateRequest(updateGatewaySchema), gatewayController.updateGateway);

/**
 * @swagger
 *  /gateway:
 *   post:
 *     summary: Delete gateway by gatewayId
 *     description: This endpoint deletes gateway by gatewayId
 *     tags:
 *       - Gateways
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/deleteGatewaySchema'
 *     responses:
 *       201:
 *         description: Gateway deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/:gatewayId', validateRequest(deleteGatewaySchema), gatewayController.deleteGateway);

export default router;
