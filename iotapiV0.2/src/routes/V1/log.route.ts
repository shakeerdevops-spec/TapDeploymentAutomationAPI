import { LogController } from '@src/controllers/V1';
import { Router } from 'express';
import { authCheck } from '@src/middlewares/authenticationMiddleware';
import { getLogsSchema } from '@src/validators';
import { validateRequest } from '@src/middlewares';

const router = Router();
const logController = new LogController();

/**
 * @swagger
 *  /log:
 *   post:
 *     summary: Get logs list
 *     description: This endpoint Gets all logs list
 *     tags:
 *       - Logs
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getLogsSchema'
 *     responses:
 *       201:
 *         description: Logs list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/', authCheck, validateRequest(getLogsSchema), logController.getLogs);

export default router;
