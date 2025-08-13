import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { TAG_HISTORY_RESPONSE_MESSAGES } from '@src/constants';
import { TagHistoryService } from '@src/services';

class TagHistoryController extends BaseController {
  private tagHistoryService: TagHistoryService;
  constructor(tagHistoryService: TagHistoryService = new TagHistoryService()) {
    super();
    this.tagHistoryService = tagHistoryService;
  }

  getTagsChartData = async (req: Request, res: Response): Promise<void> => {
    try {
      const tag = await this.tagHistoryService.getTagsChartData(req.body);
      this.handleSuccess(res, tag);
    } catch (error) {
      this.handleError(res, 500, TAG_HISTORY_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default TagHistoryController;
