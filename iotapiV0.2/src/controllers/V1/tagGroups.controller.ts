import { HttpStatusCodes, TAG_GROUPS_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import Logger from '@src/common/logger/logger';
import { TagGroupsService } from '@src/services';

class TagGroupController extends BaseController {
  private tagGroupsService: TagGroupsService;
  constructor(tagGroupsService: TagGroupsService = new TagGroupsService()) {
    super();
    this.tagGroupsService = tagGroupsService;
  }
  createTagGroup = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('TagGroup - controller - createTagGroup');
      const tagGroup = await this.tagGroupsService.createTagGroup(req.body);

      this.handleCreated(res, tagGroup, TAG_GROUPS_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, TAG_GROUPS_RESPONSE_MESSAGES.ERROR);
    }
  };

  public getTagGroupsWithTags = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('TagGroup - controller - getTagGroupsWithTags');
      const tagGroups = await this.tagGroupsService.getGroupsWithTags(req);
      res.status(200).json({
        data: tagGroups,
      });
    } catch (error) {
      res.status(500).json({ message: TAG_GROUPS_RESPONSE_MESSAGES.ERROR });
    }
  };
  getTagGroupByIdWithTagDetails = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('TagGroup - controller - getTagGroupByIdWithTagDetails');
      const group = await this.tagGroupsService.getTagGroupById(req.params.id);
      if (group) {
        this.handleSuccess(res, group);
      } else {
        this.handleError(res, 404, TAG_GROUPS_RESPONSE_MESSAGES.ERROR);
      }
    } catch (error) {
      this.handleError(res, 500, TAG_GROUPS_RESPONSE_MESSAGES.ERROR);
    }
  };
  updateTagGroup = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('TagGroup - controller - updateTagGroup');
      const updatedTagGroup = await this.tagGroupsService.updateTagGroup(req.params.id, req.body);
      if (updatedTagGroup) {
        res.status(HttpStatusCodes.CREATED).json({
          statusCode: HttpStatusCodes.CREATED,
          data: updatedTagGroup,
          message: TAG_GROUPS_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        });
      } else {
        this.handleError(res, HttpStatusCodes.NOT_FOUND, TAG_GROUPS_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, TAG_GROUPS_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteTagGroup = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('TagGroup - controller - deleteTagGroup');
      const isDeleted = await this.tagGroupsService.deleteTagGroup(req.params.id);
      if (isDeleted) {
        this.handleSuccess(res, req.params.id, HttpStatusCodes.OK, TAG_GROUPS_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleError(res, HttpStatusCodes.NOT_FOUND, TAG_GROUPS_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, HttpStatusCodes.INTERNAL_SERVER_ERROR, TAG_GROUPS_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default TagGroupController;
