import { ReportsController } from '@src/controllers/V1';
import { Router } from 'express';
import { getReportsByConfigIdSchema } from '@src/validators';
import { validateRequest } from '@src/middlewares';

const router = Router();
const reportsController = new ReportsController();

/**
 * @swagger
 * /list:
 *   post:
 *     summary: get reports data
 *     description: This endpoint gets reports.
 *     tags:
 *       - TagHistory
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Reports'
 *     responses:
 *       200:
 *         description: A list of tag history
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Reports'
 *       404:
 *         description: No reports found
 */
router.post('/list', validateRequest(getReportsByConfigIdSchema), reportsController.getReportsData);

export default router;
