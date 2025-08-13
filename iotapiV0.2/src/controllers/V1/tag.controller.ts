import { HttpStatusCodes, TAG_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import Logger from '@src/common/logger/logger';
import { TagService } from '@src/services';

class TagController extends BaseController {
  private tagService: TagService;
  constructor(tagService: TagService = new TagService()) {
    super();
    this.tagService = tagService;
  }

  createTag = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Tags - controller - createTag');
    try {
      const tag = await this.tagService.createTag(req);
      this.handleCreated(res, tag, TAG_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, TAG_RESPONSE_MESSAGES.ERROR);
    }
  };

  getTag = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Tags - controller - getTag');
    try {
      const tag = await this.tagService.getTag(req);
      this.handleSuccess(res, tag);
    } catch (error) {
      this.handleError(res, 500, TAG_RESPONSE_MESSAGES.ERROR);
    }
  };

  getUnassignedTags = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('User - controller - getUnassignedTags');
      const users = await this.tagService.getUnassignedTags(req);
      this.handleSuccess(res, users);
    } catch (error) {
      this.handleError(res, 500, TAG_RESPONSE_MESSAGES.ERROR);
    }
  };

  getTagById = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Tags - controller - getTagById');
    try {
      const tag = await this.tagService.getTagById(req.params.id);
      if (tag) {
        this.handleSuccess(res, tag);
      } else {
        this.handleNotFound(res, TAG_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, TAG_RESPONSE_MESSAGES.ERROR);
    }
  };

  updateTag = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Tags - controller - updateTag');
    try {
      const tag = await this.tagService.updateTag(req);
      if (tag) {
        this.handleCreated(res, tag, TAG_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, TAG_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, TAG_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteTag = async (req: Request, res: Response): Promise<void> => {
    Logger.info('Tags - controller - deleteTag');
    try {
      const tag = await this.tagService.deleteTag(req);
      if (tag) {
        this.handleSuccess(res, req.params.id, HttpStatusCodes.OK, TAG_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        res.status(HttpStatusCodes.NOT_FOUND).json({ message: TAG_RESPONSE_MESSAGES.NOT_FOUND });
      }
    } catch (error) {
      this.handleError(res, 500, TAG_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default TagController;
