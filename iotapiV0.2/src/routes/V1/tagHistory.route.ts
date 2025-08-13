import { Router } from 'express';
import { TagHistoryController } from '@src/controllers/V1';
import { getTagsChartData } from '@src/validators';
import { validateRequest } from '@src/middlewares';

const router = Router();
const tagHistoryController = new TagHistoryController();

/**
 * @swagger
 * /tagsChartData:
 *   post:
 *     summary: get tags chart data
 *     description: This endpoint gets tags chart data.
 *     tags:
 *       - TagHistory
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TagHistory'
 *     responses:
 *       200:
 *         description: A list of tag history
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/tagHistory'
 *       404:
 *         description: No tag history found
 */
router.post('/tagsChartData', validateRequest(getTagsChartData), tagHistoryController.getTagsChartData);

export default router;
