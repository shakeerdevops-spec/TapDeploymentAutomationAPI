import { ThingsBoardProxyController } from '@src/controllers/V1';
import { Router } from 'express';

const router = Router();
const thingsBoardProxyController = new ThingsBoardProxyController();

/**
 * @swagger
 * /thingsboard/widgetTypes:
 * get:
 * summary: Get ThingsBoard Widget Types by Bundle Alias
 * description: Proxies request to ThingsBoard API to retrieve widget types for a given bundle alias. Authenticates with ThingsBoard internally.
 * tags:
 * - ThingsBoard Proxy
 * parameters:
 * - in: query
 * name: bundleAlias
 * schema:
 * type: string
 * required: true
 * description: The alias of the widget bundle
 * responses:
 * 200:
 * description: A list of ThingsBoard widget types
 * content:
 * application/json:
 * schema:
 * type: array
 * items:
 * type: object # You might want to define a more specific schema here
 * 400:
 * description: Bad request, bundleAlias is missing
 * 500:
 * description: Internal server error, failed to fetch from ThingsBoard
 */
router.get('/', thingsBoardProxyController.getWidgetTypesByBundleAlias);

export default router;
