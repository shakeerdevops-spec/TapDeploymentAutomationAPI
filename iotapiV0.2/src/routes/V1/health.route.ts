import { Request, Response, Router } from 'express';

const router = Router();

/**
 * @swagger
 * /health:
 *   get:
 *     description: Health check endpoint
 *     responses:
 *       200:
 *         description: Returns status OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: OK
 */
router.get('/', (_: Request, res: Response) => {
  res.status(200).json({ status: 'OK' });
});

export default router;
