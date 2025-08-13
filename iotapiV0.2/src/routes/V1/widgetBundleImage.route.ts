import { ThingsBoardProxyController } from '@src/controllers/V1';
import { Router } from 'express';

const router = Router();
const thingsBoardProxyController = new ThingsBoardProxyController();

/**
 * @swagger
 * /images:
 * get:
 * summary: Get ThingsBoard Image (Proxied and Authenticated)
 * description: Proxies requests to ThingsBoard API to retrieve image assets, ensuring authentication.
 * tags:
 * - ThingsBoard Proxy
 * parameters:
 * - in: query
 * name: path
 * schema:
 * type: string
 * required: true
 * description: The relative path of the image on ThingsBoard (e.g., /static/widgets/image.png or /api/images/widgetBundle.png)
 * responses:
 * 200:
 * description: Image data
 * content:
 * image/png:
 * schema:
 * type: string
 * format: binary
 * image/jpeg:
 * schema:
 * type: string
 * format: binary
 * 400:
 * description: Bad request, image path is missing
 * 500:
 * description: Internal server error, failed to fetch image from ThingsBoard
 */
router.get('/', thingsBoardProxyController.getThingsBoardImage);

export default router;
