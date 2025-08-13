import {
  CREATE_TAG_UNITS_REQ,
  DELETE_TAG_UNITS_REQ_DATA,
  GET_TAG_UNITS_DETAILS_REQ,
  GET_TAG_UNITS_DETAILS_RESP,
  GET_TAG_UNITS_RESPONSE,
  UPDATE_TAG_UNITS_REQ_DATA,
} from '../mock/tagUnits.mock';
import { Request, Response } from 'express';

import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';
import { TAG_UNITS_RESPONSE_MESSAGES } from '../../src/constants/tagUnits.constants';
import TagUnitsController from '../../src/controllers/V1/tagUnits.controller';
import TagUnitsService from '../../src/services/tagUnits.service';

jest.mock('../../src/services/tagUnits.service.ts');

describe('TagUnitsController', () => {
  let tagUnitsService: jest.Mocked<TagUnitsService>;
  let tagUnitsController: TagUnitsController;
  beforeEach(() => {
    tagUnitsService = new TagUnitsService() as jest.Mocked<TagUnitsService>;
    tagUnitsController = new TagUnitsController(tagUnitsService);
  });

  describe('createTagUnits', () => {
    it('should create a tag Units and return success', async () => {
      const req = CREATE_TAG_UNITS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createTagUnits = { id: '1', ...req.body };
      (tagUnitsService.createTagUnits as jest.Mock).mockResolvedValue(createTagUnits);

      await tagUnitsController.createTagUnits(req, res);

      expect(tagUnitsService.createTagUnits).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_UNITS_RESPONSE_MESSAGES.CREATE_SUCCESS,
        data: createTagUnits,
        statusCode: 201,
      });
    });
  });

  describe('getTagUnits', () => {
    it('should return a list of tag Unitss', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const tagUnitss = GET_TAG_UNITS_RESPONSE;
      (tagUnitsService.getTagUnits as jest.Mock).mockResolvedValue(tagUnitss);

      await tagUnitsController.getTagUnits(req, res);

      expect(tagUnitsService.getTagUnits).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: tagUnitss,
        count: tagUnitss.length,
        statusCode: 200,
      });
    });
  });

  describe('getTagUnitsById', () => {
    it('should return a tag Units by ID', async () => {
      const req = GET_TAG_UNITS_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const tagUnits = GET_TAG_UNITS_DETAILS_RESP;
      (tagUnitsService.getTagUnitsById as jest.Mock).mockResolvedValue(tagUnits);

      await tagUnitsController.getTagUnitsById(req, res);

      expect(tagUnitsService.getTagUnitsById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: tagUnits,
      });
    });

    it('should return 404 if tag Units not found', async () => {
      const req = GET_TAG_UNITS_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagUnitsService.getTagUnitsById as jest.Mock).mockResolvedValue(null);

      await tagUnitsController.getTagUnitsById(req, res);

      expect(tagUnitsService.getTagUnitsById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: TAG_UNITS_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('updateTagUnits', () => {
    it('should update a tag Units and return success', async () => {
      const req = UPDATE_TAG_UNITS_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;
      const updatedTag = { id: '1', ...req.body };
      (tagUnitsService.updateTagUnits as jest.Mock).mockResolvedValue(updatedTag);

      await tagUnitsController.updateTagUnits(req, res);

      expect(tagUnitsService.updateTagUnits).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_UNITS_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        data: updatedTag,
        statusCode: 201,
      });
    });

    it('should return 404 if tag Units not found', async () => {
      const req = UPDATE_TAG_UNITS_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagUnitsService.updateTagUnits as jest.Mock).mockResolvedValue(null);

      await tagUnitsController.updateTagUnits(req, res);

      expect(tagUnitsService.updateTagUnits).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: TAG_UNITS_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('deleteTagUnits', () => {
    it('should delete a tag Units  and return success', async () => {
      const req = DELETE_TAG_UNITS_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagUnitsService.deleteTagUnits as jest.Mock).mockResolvedValue({ id: '1' });

      await tagUnitsController.deleteTagUnits(req, res);

      expect(tagUnitsService.deleteTagUnits).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_UNITS_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
        data: '1',
        error: undefined,
        page: undefined,
        totalRecords: undefined,
      });
    });

    it('should return 404 if tag Units not found', async () => {
      const req = DELETE_TAG_UNITS_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagUnitsService.deleteTagUnits as jest.Mock).mockResolvedValue(null);

      await tagUnitsController.deleteTagUnits(req, res);

      expect(tagUnitsService.deleteTagUnits).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_UNITS_RESPONSE_MESSAGES.NOT_FOUND,
      });
    });
  });
});
