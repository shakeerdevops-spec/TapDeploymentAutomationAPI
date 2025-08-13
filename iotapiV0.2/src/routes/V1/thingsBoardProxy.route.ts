import { ThingsBoardProxyController } from '@src/controllers/V1';
import { Router } from 'express';

const router = Router();
const thingsBoardProxyController = new ThingsBoardProxyController();

/**
 * @swagger
 * /thingsboard/token:
 *   get:
 *     summary: Get ThingsBoard Access Token
 *     description: Returns the JWT token used to access ThingsBoard APIs and images.
 *     tags:
 *       - ThingsBoard Proxy
 *     responses:
 *       200:
 *         description: Token retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       500:
 *         description: Internal server error
 */

router.get('/token', thingsBoardProxyController.getThingsBoardToken);
/**
 * @swagger
 * /thingsboard/widgetBundles:
 * get:
 * summary: Get ThingsBoard Widget Bundles
 * description: Proxies request to ThingsBoard API to retrieve a list of all widget bundles. Authenticates with ThingsBoard internally.
 * tags:
 * - ThingsBoard Proxy
 * responses:
 * 200:
 * description: A list of ThingsBoard widget bundles
 * content:
 * application/json:
 * schema:
 * type: array
 * items:
 * type: object # You might want to define a more specific schema here
 * 500:
 * description: Internal server error, failed to fetch from ThingsBoard
 */
router.get('/widgetsBundles', thingsBoardProxyController.getWidgetBundles);

export default router;
