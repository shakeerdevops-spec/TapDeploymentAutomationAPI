import { downloadAlarmHistorySchema, downloadReportsSchema } from '@src/validators';

import { DownloadController } from '@src/controllers/V1';
import express from 'express';
import { validateRequest } from '@src/middlewares';

const router = express.Router();
const downloadController = new DownloadController();
/**
 * @swagger
 * /download-report:
 *   get:
 *     summary: Download report in specified format
 *     description: This endpoint generates and downloads a report in PDF, Excel, or CSV format.
 *     tags:
 *       - Report
 *     parameters:
 *       - name: format
 *         in: query
 *         description: The format of the report to download.
 *         required: true
 *         schema:
 *           type: string
 *           enum: [pdf, xls, csv]
 *     responses:
 *       200:
 *         description: Report downloaded successfully
 *       400:
 *         description: Invalid format
 *       500:
 *         description: Internal server error
 */
router.get('/tags_reports', validateRequest(downloadReportsSchema), downloadController.generateTagsReport);

/**
 * @swagger
 * /downloadAlarmHistory:
 *   get:
 *     summary: Download alarm history report
 *     description: This endpoint generates and downloads the alarm history report.
 *     tags:
 *       - Report
 *     parameters:
 *       - name: format
 *         in: query
 *         description: The format of the report to download.
 *         required: true
 *         schema:
 *           type: string
 *           enum: [pdf, xls, csv]
 *       - name: startDate
 *         in: query
 *         description: The start date for the report.
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *       - name: endDate
 *         in: query
 *         description: The end date for the report.
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *       - name: startTime
 *         in: query
 *         description: The start time for the report (optional).
 *         required: false
 *         schema:
 *           type: string
 *       - name: endTime
 *         in: query
 *         description: The end time for the report (optional).
 *         required: false
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Alarm history report downloaded successfully
 *       400:
 *         description: Invalid format or parameters
 *       500:
 *         description: Internal server error
 */
router.get(
  '/downloadAlarmHistory',
  validateRequest(downloadAlarmHistorySchema),
  downloadController.downloadAlarmHistory,
);

export default router;
