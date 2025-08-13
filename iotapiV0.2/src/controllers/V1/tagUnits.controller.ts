import { HttpStatusCodes, TAG_UNITS_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { TagUnitsService } from '@src/services';

class TagUnitsController extends BaseController {
  private tagUnitsService: TagUnitsService;
  constructor(tagUnitsService: TagUnitsService = new TagUnitsService()) {
    super();
    this.tagUnitsService = tagUnitsService;
  }
  createTagUnits = async (req: Request, res: Response): Promise<void> => {
    try {
      const tagUnits = await this.tagUnitsService.createTagUnits(req.body);

      this.handleCreated(res, tagUnits, TAG_UNITS_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, TAG_UNITS_RESPONSE_MESSAGES.ERROR);
    }
  };

  getTagUnits = async (_req: Request, res: Response): Promise<void> => {
    try {
      const tagUnitss = await this.tagUnitsService.getTagUnits();
      this.handleSuccess(res, tagUnitss);
    } catch (error) {
      this.handleError(res, 500, TAG_UNITS_RESPONSE_MESSAGES.ERROR);
    }
  };
  getTagUnitsById = async (req: Request, res: Response): Promise<void> => {
    try {
      const tagUnits = await this.tagUnitsService.getTagUnitsById(req.params.id);
      if (tagUnits) {
        this.handleSuccess(res, tagUnits);
      } else {
        this.handleNotFound(res, TAG_UNITS_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      console.log(error);
      this.handleError(res, 500, TAG_UNITS_RESPONSE_MESSAGES.ERROR);
    }
  };
  updateTagUnits = async (req: Request, res: Response): Promise<void> => {
    try {
      const tagUnits = await this.tagUnitsService.updateTagUnits(req.params.id, req.body);
      if (tagUnits) {
        this.handleCreated(res, tagUnits, TAG_UNITS_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, TAG_UNITS_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, TAG_UNITS_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteTagUnits = async (req: Request, res: Response): Promise<void> => {
    try {
      const tagUnits = await this.tagUnitsService.deleteTagUnits(req.params.id);
      if (tagUnits) {
        this.handleSuccess(res, req.params.id, HttpStatusCodes.OK, TAG_UNITS_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        res.status(HttpStatusCodes.NOT_FOUND).json({ message: TAG_UNITS_RESPONSE_MESSAGES.NOT_FOUND });
      }
    } catch (error) {
      this.handleError(res, 500, TAG_UNITS_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default TagUnitsController;
