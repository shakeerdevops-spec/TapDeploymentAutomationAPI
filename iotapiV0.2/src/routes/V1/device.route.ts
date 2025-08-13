import {
  createDeviceSchema,
  deleteDeviceSchema,
  getDeviceSchema,
  getDevicesSchema,
  updateDeviceSchema,
} from '@src/validators';

import { DeviceController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const deviceController = new DeviceController();

/**
 * @swagger
 *  /device:
 *   post:
 *     summary: Create a new device
 *     description: This endpoint creates a new device.
 *     tags:
 *       - Devices
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateDevice'
 *     responses:
 *       201:
 *         description: Device created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createDeviceSchema), deviceController.createDevice);

/**
 * @swagger
 *  /device:
 *   post:
 *     summary: Get devices list
 *     description: This endpoint Gets all devices list
 *     tags:
 *       - Devices
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getDevicesSchema'
 *     responses:
 *       201:
 *         description: Devices list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.post('/list', validateRequest(getDevicesSchema), deviceController.getDevices);

/**
 * @swagger
 *  /device:
 *   post:
 *     summary: Get not connected devices list
 *     description: This endpoint Gets all devices list
 *     tags:
 *       - Devices
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getDevicesSchema'
 *     responses:
 *       201:
 *         description: Devices list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/not-connected', validateRequest(getDevicesSchema), deviceController.getNotConnectedDevices);

/**
 * @swagger
 *  /device:
 *   post:
 *     summary: Get device details by deviceId
 *     description: This endpoint gets device details by deviceId
 *     tags:
 *       - Devices
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getDeviceSchema'
 *     responses:
 *       201:
 *         description: Devices details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:deviceId', validateRequest(getDeviceSchema), deviceController.getDeviceById);

/**
 * @swagger
 *  /device:
 *   post:
 *     summary: Update device by deviceId
 *     description: This endpoint updates device details by deviceId
 *     tags:
 *       - Devices
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updateDeviceSchema'
 *     responses:
 *       201:
 *         description: Device updated successfully
 *       400:
 *         description: Invalid input
 */
router.put('/:deviceId', validateRequest(updateDeviceSchema), deviceController.updateDevice);

/**
 * @swagger
 *  /device:
 *   post:
 *     summary: Delete device by deviceId
 *     description: This endpoint deletes device by deviceId
 *     tags:
 *       - Devices
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/deleteDeviceSchema'
 *     responses:
 *       201:
 *         description: Device deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/:deviceId', validateRequest(deleteDeviceSchema), deviceController.deleteDevice);

export default router;
