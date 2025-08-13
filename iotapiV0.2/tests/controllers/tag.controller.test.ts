import {
  CREATE_TAG_REQ,
  DELETE_TAG_REQ_DATA,
  GET_TAG_DETAILS_REQ,
  GET_TAG_DETAILS_RESP,
  GET_TAG_RESPONSE,
  UPDATE_TAG_REQ_DATA,
} from '../mock/tag.mock';
import { Request, Response } from 'express';

import { HttpStatusCodes } from '../../src/constants/httpStatusCodes';
import { TAG_RESPONSE_MESSAGES } from '../../src/constants/tag.constants';
import TagController from '../../src/controllers/V1/tag.controller';
import TagService from '../../src/services/tag.service';

jest.mock('../../src/services/tag.service.ts');

describe('TagController', () => {
  let tagService: jest.Mocked<TagService>;
  let tagController: TagController;
  beforeEach(() => {
    tagService = new TagService() as jest.Mocked<TagService>;
    tagController = new TagController(tagService);
  });

  describe('createTag', () => {
    it('should create a tag  and return success', async () => {
      const req = CREATE_TAG_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const createTag = { id: '1', ...req.body };
      (tagService.createTag as jest.Mock).mockResolvedValue(createTag);

      await tagController.createTag(req, res);

      expect(tagService.createTag).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_RESPONSE_MESSAGES.CREATE_SUCCESS,
        data: createTag,
        statusCode: 201,
      });
    });
  });

  describe('getTag', () => {
    it('should return a list of tag ', async () => {
      const req = {} as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const tag = GET_TAG_RESPONSE;
      (tagService.getTag as jest.Mock).mockResolvedValue(tag);

      await tagController.getTag(req, res);

      expect(tagService.getTag).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        data: tag,
        count: tag.length,
        statusCode: 200,
      });
    });
  });

  describe('getTagById', () => {
    it('should return a tag  by ID', async () => {
      const req = GET_TAG_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      const tag = GET_TAG_DETAILS_RESP;
      (tagService.getTagById as jest.Mock).mockResolvedValue(tag);

      await tagController.getTagById(req, res);

      expect(tagService.getTagById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        statusCode: HttpStatusCodes.OK,
        data: tag,
      });
    });

    it('should return 404 if tag  not found', async () => {
      const req = GET_TAG_DETAILS_REQ as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagService.getTagById as jest.Mock).mockResolvedValue(null);

      await tagController.getTagById(req, res);

      expect(tagService.getTagById).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: TAG_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('updateTag', () => {
    it('should update a tag and return success', async () => {
      const req = UPDATE_TAG_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;
      const updatedTag = { id: '1', ...req.body };
      (tagService.updateTag as jest.Mock).mockResolvedValue(updatedTag);

      await tagController.updateTag(req, res);

      expect(tagService.updateTag).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.CREATED);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_RESPONSE_MESSAGES.UPDATE_SUCCESS,
        data: updatedTag,
        statusCode: 201,
      });
    });

    it('should return 404 if tag  not found', async () => {
      const req = UPDATE_TAG_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagService.updateTag as jest.Mock).mockResolvedValue(null);

      await tagController.updateTag(req, res);

      expect(tagService.updateTag).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        data: null,
        message: TAG_RESPONSE_MESSAGES.NOT_FOUND,
        statusCode: 404,
      });
    });
  });

  describe('deleteTag', () => {
    it('should delete a tag type  and return success', async () => {
      const req = DELETE_TAG_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagService.deleteTag as jest.Mock).mockResolvedValue({ id: '1' });

      await tagController.deleteTag(req, res);

      expect(tagService.deleteTag).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.OK);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_RESPONSE_MESSAGES.DELETE_SUCCESS,
        statusCode: HttpStatusCodes.OK,
        data: '1',
        error: undefined,
        page: undefined,
        totalRecords: undefined,
      });
    });

    it('should return 404 if tag  not found', async () => {
      const req = DELETE_TAG_REQ_DATA as unknown as Request;
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

      (tagService.deleteTag as jest.Mock).mockResolvedValue(null);

      await tagController.deleteTag(req, res);

      expect(tagService.deleteTag).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(HttpStatusCodes.NOT_FOUND);
      expect(res.json).toHaveBeenCalledWith({
        message: TAG_RESPONSE_MESSAGES.NOT_FOUND,
      });
    });
  });
});
