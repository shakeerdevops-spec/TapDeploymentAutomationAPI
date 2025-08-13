import {
  CREATE_TAG_DATA_TYPES_REQ,
  DELETE_TAG_DATA_TYPES_REQ_DATA,
  GET_TAG_DATA_TYPES_DETAILS_REQ,
  GET_TAG_DATA_TYPES_DETAILS_RESP,
  GET_TAG_DATA_TYPES_RESPONSE,
  UPDATE_TAG_DATA_TYPES_REQ_DATA,
} from '../mock/tagDataTypes.mock';
import { Request, Response } from 'express';

import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';
import { TAG_DATA_TYPES_RESPONSE_MESSAGES } from '../../src/constants/tagDataTypes.constants';
import TagDataTypesController from '../../src/controllers/V1/tagDataTypes.controller';
import TagDataTypesService from '../../src/services/tagDataTypes.service';

jest.mock('../../src/services/tagDataTypes.service.ts');

describe('TagDataTypesController', () => {
  let tagDataTypesService: jest.Mocked<TagDataTypesService>;
  let tagDataTypesController: TagDataTypesController;
  beforeEach(() => {
    tagDataTypesService = new TagDataTypesService() as jest.Mocked<TagDataTypesService>;
    tagDataTypesController = new TagDataTypesController(tagDataTypesService);
  });
  describe('createTagDataType', () => {
    it('should create a tag data type  and return success', async () => {
      const req = CREATE_TAG_DATA_TYPES_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const tagDataType = { id: '1', ...req.body };
      (tagDataTypesService.createTagDataType as jest.Mock).mockResolvedValue(tagDataType);

      await tagDataTypesController.createTagDataType(req, res);

      expect(tagDataTypesService.createTagDataType).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_DATA_TYPES_RESPONSE_MESSAGES.CREATE_SUCCESS,
        data: tagDataType,
        statusCode: 201,
      });
    });
  });

  describe('getTagDataType', () => {
    it('should return a list of tag data types', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const tagDataTypes = GET_TAG_DATA_TYPES_RESPONSE;
      (tagDataTypesService.getTagDataType as jest.Mock).mockResolvedValue(tagDataTypes);

      await tagDataTypesController.getTagDataType(req, res);

      expect(tagDataTypesService.getTagDataType).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: tagDataTypes,
        count: tagDataTypes.length,
        statusCode: 200,
      });
    });
  });

  describe('getTagDataTypeById', () => {
    it('should return a tag data type by ID', async () => {
      const req = GET_TAG_DATA_TYPES_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const tagDataType = GET_TAG_DATA_TYPES_DETAILS_RESP;
      (tagDataTypesService.getTagDataTypeById as jest.Mock).mockResolvedValue(tagDataType);

      await tagDataTypesController.getTagDataTypeById(req, res);

      expect(tagDataTypesService.getTagDataTypeById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: tagDataType,
      });
    });

    it('should return 404 if tag data type not found', async () => {
      const req = GET_TAG_DATA_TYPES_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagDataTypesService.getTagDataTypeById as jest.Mock).mockResolvedValue(null);

      await tagDataTypesController.getTagDataTypeById(req, res);

      expect(tagDataTypesService.getTagDataTypeById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: TAG_DATA_TYPES_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('updateTagDataType', () => {
    it('should update a tag data type  and return success', async () => {
      const req = UPDATE_TAG_DATA_TYPES_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;
      const tagDataType = { id: '1', ...req.body };
      (tagDataTypesService.updateTagDataType as jest.Mock).mockResolvedValue(tagDataType);

      await tagDataTypesController.updateTagDataType(req, res);

      expect(tagDataTypesService.updateTagDataType).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_DATA_TYPES_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        data: tagDataType,
        statusCode: 201,
      });
    });

    it('should return 404 if tag data type not found', async () => {
      const req = UPDATE_TAG_DATA_TYPES_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagDataTypesService.updateTagDataType as jest.Mock).mockResolvedValue(null);

      await tagDataTypesController.updateTagDataType(req, res);

      expect(tagDataTypesService.updateTagDataType).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: TAG_DATA_TYPES_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('deleteTagDataType', () => {
    it('should delete a tagData type and return success', async () => {
      const req = DELETE_TAG_DATA_TYPES_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagDataTypesService.deleteTagDataType as jest.Mock).mockResolvedValue({ id: '1' });

      await tagDataTypesController.deleteTagDataType(req, res);

      expect(tagDataTypesService.deleteTagDataType).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_DATA_TYPES_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
        data: '1',
        error: undefined,
        page: undefined,
        totalRecords: undefined,
      });
    });

    it('should return 404 if tagData type not found', async () => {
      const req = DELETE_TAG_DATA_TYPES_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagDataTypesService.deleteTagDataType as jest.Mock).mockResolvedValue(null);

      await tagDataTypesController.deleteTagDataType(req, res);

      expect(tagDataTypesService.deleteTagDataType).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_DATA_TYPES_RESPONSE_MESSAGES.NOT_FOUND,
      });
    });
  });
});
