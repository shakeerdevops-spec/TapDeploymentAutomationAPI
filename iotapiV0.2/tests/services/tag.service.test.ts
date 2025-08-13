import { CREATE_TAG_DATA, GET_TAG_DETAILS_RESP, GET_TAG_RESPONSE, TAG_ID, UPDATE_TAG_DATA } from '../mock/tag.mock';
import { CreateTagDto, UpdateTagDto } from '../../src/validators/tag.validator';

import { ITagDocument } from '../../src/models/tag.model';
import { STATUSES } from '../../src/constants';
import TagRepository from '../../src/repositories/tag.repository';
import TagService from '../../src/services/tag.service';

jest.mock('../../src/repositories/tag.repository.ts');

describe('TagService', () => {
  let tagRepository: jest.Mocked<TagRepository>;
  let tagService: TagService;

  beforeEach(() => {
    tagRepository = new TagRepository() as jest.Mocked<TagRepository>;
    tagService = new TagService(tagRepository);
  });
  describe('createTag', () => {
    it('should create a tag  successfully', async () => {
      const tagData = CREATE_TAG_DATA as CreateTagDto;
      const createdTag = {
        id: TAG_ID,
        ...tagData,
        status: STATUSES.ACTIVE,
      };

      (tagRepository.createTag as jest.Mock).mockResolvedValue(createdTag);

      const result = await tagService.createTag(tagData);

      expect(tagRepository.createTag).toHaveBeenCalledWith({ ...tagData });
      expect(result).toEqual(createdTag);
    });

    it('should throw an error if creation fails', async () => {
      const tagData: CreateTagDto = {
        dataTypeId: '66e019894f7cf4f9724b83c9',
        deviceId: '66d69daadc6c6d4e6409b317',
        tagType: 'read',
        tagAddress: 1,
        highValue: 1,
        lowValue: 2,
        actualValue: 11,
      };

      (tagRepository.createTag as jest.Mock).mockRejectedValue(new Error('Failed to create tag '));

      await expect(tagService.createTag(tagData)).rejects.toThrow('Failed to create tag ');
    });
  });

  describe('getTag', () => {
    it('should return a list of tag', async () => {
      const tagTypes = GET_TAG_RESPONSE;

      (tagRepository.find as jest.Mock).mockResolvedValue(tagTypes);

      const result = await tagService.getTag();

      expect(tagRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
      expect(result).toEqual(tagTypes);
    });
  });

  describe('getTagById', () => {
    it('should return a process tag  by ID', async () => {
      const tagId = TAG_ID as string;
      const tag = GET_TAG_DETAILS_RESP as Partial<ITagDocument>;

      (tagRepository.findById as jest.Mock).mockResolvedValue(tag as ITagDocument);

      const result = await tagService.getTagById(tagId);

      expect(tagRepository.findById).toHaveBeenCalledWith(tagId);
      expect(result).toEqual(tag);
    });

    it('should return null if tag   not found', async () => {
      const tagId = TAG_ID as string;

      (tagRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await tagService.getTagById(tagId);

      expect(tagRepository.findById).toHaveBeenCalledWith(tagId);
      expect(result).toBeNull();
    });
  });

  describe('updateTag', () => {
    it('should update a tag  successfully', async () => {
      const tagId = TAG_ID;
      const updateData = UPDATE_TAG_DATA as UpdateTagDto;
      const updatedTag = {
        id: tagId,
        ...updateData,
      } as Partial<ITagDocument>;

      (tagRepository.updateTag as jest.Mock).mockResolvedValue(updatedTag as ITagDocument);

      const result = await tagService.updateTag(tagId, updateData);

      expect(tagRepository.updateTag).toHaveBeenCalledWith(tagId, updateData);
      expect(result).toEqual(updatedTag);
    });

    it('should return null if update fails', async () => {
      const tagId = TAG_ID as string;
      const updateData = UPDATE_TAG_DATA as UpdateTagDto;

      (tagRepository.updateTag as jest.Mock).mockResolvedValue(null);

      const result = await tagService.updateTag(tagId, updateData);

      expect(tagRepository.updateTag).toHaveBeenCalledWith(tagId, updateData);
      expect(result).toBeNull();
    });
  });

  describe('deleteTag', () => {
    it('should delete a tag  successfully', async () => {
      const tagId = TAG_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateTagDto;
      (tagRepository.updateTag as jest.Mock).mockResolvedValue({
        id: tagId,
      } as Partial<ITagDocument>);

      const result = await tagService.deleteTag(tagId);

      expect(tagRepository.updateTag).toHaveBeenCalledWith(tagId, reqData);
      expect(result).toEqual({ id: tagId });
    });

    it('should return null if delete fails', async () => {
      const tagId = TAG_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateTagDto;
      (tagRepository.updateTag as jest.Mock).mockResolvedValue(null);

      const result = await tagService.deleteTag(tagId);

      expect(tagRepository.updateTag).toHaveBeenCalledWith(tagId, reqData);
      expect(result).toBeNull();
    });
  });
});
