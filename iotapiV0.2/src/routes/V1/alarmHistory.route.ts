import { createAlarmHistorySchema, getAlarmHistorySchema, getAlarmHistorysSchema } from '@src/validators';

import { AlarmHistoryController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const alarmHistoryController = new AlarmHistoryController();

/**
 * @swagger
 * /alarmHistory:
 *   post:
 *     summary: Create a new alarmHistory
 *     description: This endpoint creates a new alarmHistory.
 *     alarmHistorys:
 *       - alarmHistory
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/alarmHistory'
 *     responses:
 *       201:
 *         description: Process alarmHistory  created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createAlarmHistorySchema), alarmHistoryController.createAlarmHistory);

/**
 *
 * @swagger
 * /alarmHistory/alarmHistoryList:
 *   get:
 *     summary: Get alarmHistorys
 *     description: Retrieve a list of all alarmHistorys.
 *     alarmHistorys:
 *       - alarmHistorys
 *     responses:
 *       200:
 *         description: A list of alarmHistorys
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/alarmHistory'
 *       404:
 *         description: No process alarmHistory  found
 */
router.post('/alarmHistoryList', validateRequest(getAlarmHistorysSchema), alarmHistoryController.getAlarmHistory);

/**
 *
 * @swagger
 * /alarmHistory/{alarmHistoryId}:
 *   get:
 *     summary: Get alarmHistorys
 *     description: Retrieve a list of  alarmHistory  by id.
 *     alarmHistorys:
 *       - alarmHistory
 *     responses:
 *       200:
 *         description: A list of alarmHistory
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/alarmHistory'
 *       404:
 *         description: No alarmHistory type found
 */
router.get('/:id', validateRequest(getAlarmHistorySchema), alarmHistoryController.getAlarmHistoryById);
export default router;
