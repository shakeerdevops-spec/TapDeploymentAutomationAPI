import { Request, Response } from 'express';
import { BaseController } from './base.controller';
import { ThingsBoardProxyService } from '@src/services';

class ThingsBoardProxyController extends BaseController {
  private thingsBoardProxyService: ThingsBoardProxyService;

  constructor(thingsBoardProxyService: ThingsBoardProxyService = new ThingsBoardProxyService()) {
    super();
    this.thingsBoardProxyService = thingsBoardProxyService;
  }

  getThingsBoardToken = async (_req: Request, res: Response): Promise<void> => {
    try {
      const token = await this.thingsBoardProxyService.loginToThingsBoard();
      res.json({ token });
    } catch (error: unknown) {
      console.error('Error in getThingsBoardToken:', error);
      this.handleError(res, 500, 'Failed to get ThingsBoard token');
    }
  };

  getWidgetBundles = async (_req: Request, res: Response): Promise<void> => {
    try {
      const widgetBundles = await this.thingsBoardProxyService.getWidgetBundles();
      this.handleSuccess(res, widgetBundles);
    } catch (error: unknown) {
      console.error('Error in ThingsBoardProxyController.getWidgetBundles:', error);
      this.handleError(res, 500, (error as Error).message || 'Failed to fetch widget bundles from ThingsBoard.');
    }
  };

  getWidgetTypesByBundleAlias = async (req: Request, res: Response): Promise<void> => {
    const { widgetsBundleId, ...otherQueryParams } = req.query;

    if (!widgetsBundleId) {
      this.handleError(res, 400, 'widgetsBundleId is required.');
      return;
    }

    try {
      const widgetTypes = await this.thingsBoardProxyService.getWidgetTypesByBundleAlias(
        widgetsBundleId as string,
        otherQueryParams,
      );
      this.handleSuccess(res, widgetTypes);
    } catch (error: unknown) {
      console.error('Error in getWidgetTypesByBundleAlias:', error);
      this.handleError(res, 500, (error as Error).message || 'Failed to fetch widget types from ThingsBoard.');
    }
  };

  getThingsBoardImage = async (req: Request, res: Response): Promise<void> => {
    const imagePath = req.query.path as string;
    if (!imagePath) {
      this.handleError(res, 400, 'Image path is required.');
      return;
    }
    const cleanImagePath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;

    try {
      const imageResponse = await this.thingsBoardProxyService.getThingsBoardImage(cleanImagePath);
      res.setHeader('Content-Type', imageResponse.headers['content-type'] || 'image/png');
      res.setHeader('Cache-Control', 'public, max-age=31536000');
      res.send(imageResponse.data);
    } catch (error: unknown) {
      console.error('Error in ThingsBoardProxyController.getThingsBoardImage:', error);
      this.handleError(res, 500, (error as Error).message || 'Failed to fetch image from ThingsBoard.');
    }
  };
}

export default ThingsBoardProxyController;
