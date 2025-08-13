import { HttpStatusCodes, TAG_DATA_TYPES_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import Logger from '@src/common/logger/logger';
import { TagDataTypesService } from '@src/services';

class TagDataTypesController extends BaseController {
  private tagDataTypesService: TagDataTypesService;
  constructor(tagDataTypesService: TagDataTypesService = new TagDataTypesService()) {
    super();
    this.tagDataTypesService = tagDataTypesService;
  }
  createTagDataType = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('TagDataTypes - controller - createTagDataType');
      const tagDataType = await this.tagDataTypesService.createTagDataType(req.body);

      this.handleCreated(res, tagDataType, TAG_DATA_TYPES_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, TAG_DATA_TYPES_RESPONSE_MESSAGES.ERROR);
    }
  };

  getTagDataType = async (_req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('TagDataTypes - controller - getTagDataType');
      const TagDataTypes = await this.tagDataTypesService.getTagDataType();
      this.handleSuccess(res, TagDataTypes);
    } catch (error) {
      this.handleError(res, 500, TAG_DATA_TYPES_RESPONSE_MESSAGES.ERROR);
    }
  };
  getTagDataTypeById = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('TagDataTypes - controller - getTagDataTypeById');
      const TagDataType = await this.tagDataTypesService.getTagDataTypeById(req.params.id);
      if (TagDataType) {
        this.handleSuccess(res, TagDataType);
      } else {
        this.handleNotFound(res, TAG_DATA_TYPES_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, TAG_DATA_TYPES_RESPONSE_MESSAGES.ERROR);
    }
  };
  updateTagDataType = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('TagDataTypes - controller - updateTagDataType');
      const TagDataType = await this.tagDataTypesService.updateTagDataType(req.params.id, req.body);
      if (TagDataType) {
        this.handleCreated(res, TagDataType, TAG_DATA_TYPES_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, TAG_DATA_TYPES_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, TAG_DATA_TYPES_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteTagDataType = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('TagDataTypes - controller - deleteTagDataType');
      const TagDataType = await this.tagDataTypesService.deleteTagDataType(req.params.id);
      if (TagDataType) {
        this.handleSuccess(res, req.params.id, HttpStatusCodes.OK, TAG_DATA_TYPES_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        res.status(HttpStatusCodes.NOT_FOUND).json({ message: TAG_DATA_TYPES_RESPONSE_MESSAGES.NOT_FOUND });
      }
    } catch (error) {
      this.handleError(res, 500, TAG_DATA_TYPES_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default TagDataTypesController;
