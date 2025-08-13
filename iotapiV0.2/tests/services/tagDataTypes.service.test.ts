import {
  CREATE_TAG_DATA_TYPES_DATA,
  GET_TAG_DATA_TYPES_DETAILS_RESP,
  GET_TAG_DATA_TYPES_RESPONSE,
  TAG_DATA_TYPES_ID,
  UPDATE_TAG_DATA_TYPES_DATA,
} from '../mock/tagDataTypes.mock';
import { CreateTagDataTypesDto, UpdateTagDataTypesDto } from '../../src/validators/tagDataTypes.validator';

import { ITagDataTypesDocument } from '../../src/models/tagDataTypes.model';
import { STATUSES } from '../../src/constants';
import TagDataTypeRepository from '../../src/repositories/tagDataTypes.repository';
import TagDataTypeService from '../../src/services/tagDataTypes.service';

jest.mock('../../src/repositories/tagDataTypes.repository.ts');

describe('TagDataTypeService', () => {
  let tagDataTypeRepository: jest.Mocked<TagDataTypeRepository>;
  let tagDataTypeService: TagDataTypeService;

  beforeEach(() => {
    tagDataTypeRepository = new TagDataTypeRepository() as jest.Mocked<TagDataTypeRepository>;
    tagDataTypeService = new TagDataTypeService(tagDataTypeRepository);
  });
  describe('createTagDataType', () => {
    it('should create a tag data type successfully', async () => {
      const tagDataType = CREATE_TAG_DATA_TYPES_DATA;
      const createdProtocol = {
        id: TAG_DATA_TYPES_ID,
        ...tagDataType,
      } as Partial<ITagDataTypesDocument>;

      (tagDataTypeRepository.create as jest.Mock).mockResolvedValue(createdProtocol);

      const result = await tagDataTypeService.createTagDataType(tagDataType);

      expect(tagDataTypeRepository.create).toHaveBeenCalledWith(tagDataType);
      expect(result).toEqual(createdProtocol);
    });

    it('should throw an error if creation fails', async () => {
      const tagDataType: CreateTagDataTypesDto = {
        name: 'IOT',
        bitSize: 4,
      };

      (tagDataTypeRepository.create as jest.Mock).mockRejectedValue(new Error('Failed to create protocol'));

      await expect(tagDataTypeService.createTagDataType(tagDataType)).rejects.toThrow('Failed to create protocol');
    });
  });

  describe('TagDataTypeService', () => {
    describe('getTagDataType', () => {
      it('should return a list of tag data types', async () => {
        const tagDataType = GET_TAG_DATA_TYPES_RESPONSE;

        (tagDataTypeRepository.find as jest.Mock).mockResolvedValue(tagDataType);

        const result = await tagDataTypeService.getTagDataType();

        expect(tagDataTypeRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
        expect(result).toEqual(tagDataType);
      });
    });
  });

  describe('getTagDataTypeById', () => {
    it('should return a communication protocol by ID', async () => {
      const tagDataTypeId = TAG_DATA_TYPES_ID as string;
      const tagDataType = GET_TAG_DATA_TYPES_DETAILS_RESP as Partial<ITagDataTypesDocument>;

      (tagDataTypeRepository.findById as jest.Mock).mockResolvedValue(tagDataType as ITagDataTypesDocument);

      const result = await tagDataTypeService.getTagDataTypeById(tagDataTypeId);

      expect(tagDataTypeRepository.findById).toHaveBeenCalledWith(tagDataTypeId);
      expect(result).toEqual(tagDataType);
    });

    it('should return null if tag data type  not found', async () => {
      const tagDataTypeId = TAG_DATA_TYPES_ID as string;

      (tagDataTypeRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await tagDataTypeService.getTagDataTypeById(tagDataTypeId);

      expect(tagDataTypeRepository.findById).toHaveBeenCalledWith(tagDataTypeId);
      expect(result).toBeNull();
    });
  });

  describe('updateTag data type', () => {
    it('should update a communication tag data type successfully', async () => {
      const tagDataTypeId = TAG_DATA_TYPES_ID as string;
      const tagDataType = UPDATE_TAG_DATA_TYPES_DATA as UpdateTagDataTypesDto;
      const updatedProtocol = {
        id: tagDataTypeId,
        ...tagDataType,
      } as Partial<ITagDataTypesDocument>;

      (tagDataTypeRepository.findByIdAndUpdate as jest.Mock).mockResolvedValue(
        updatedProtocol as ITagDataTypesDocument,
      );

      const result = await tagDataTypeService.updateTagDataType(tagDataTypeId, tagDataType);

      expect(tagDataTypeRepository.findByIdAndUpdate).toHaveBeenCalledWith(tagDataTypeId, tagDataType);
      expect(result).toEqual(updatedProtocol);
    });

    it('should return null if update fails', async () => {
      const tagDataTypeId = TAG_DATA_TYPES_ID as string;
      const tagDataType = UPDATE_TAG_DATA_TYPES_DATA as UpdateTagDataTypesDto;

      (tagDataTypeRepository.findByIdAndUpdate as jest.Mock).mockResolvedValue(null);

      const result = await tagDataTypeService.updateTagDataType(tagDataTypeId, tagDataType);

      expect(tagDataTypeRepository.findByIdAndUpdate).toHaveBeenCalledWith(tagDataTypeId, tagDataType);
      expect(result).toBeNull();
    });
  });

  describe('deleteTagDataType', () => {
    it('should delete a tag data type successfully', async () => {
      const tagDataTypeId = TAG_DATA_TYPES_ID as string;
      const tagDataType = { status: STATUSES.INACTIVE } as UpdateTagDataTypesDto;
      (tagDataTypeRepository.findByIdAndUpdate as jest.Mock).mockResolvedValue({
        id: tagDataTypeId,
      } as Partial<ITagDataTypesDocument>);

      const result = await tagDataTypeService.deleteTagDataType(tagDataTypeId);

      expect(tagDataTypeRepository.findByIdAndUpdate).toHaveBeenCalledWith(tagDataTypeId, tagDataType);
      expect(result).toEqual({ id: tagDataTypeId });
    });

    it('should return null if delete fails', async () => {
      const tagDataTypeId = TAG_DATA_TYPES_ID as string;
      const tagDataType = { status: STATUSES.INACTIVE } as UpdateTagDataTypesDto;
      (tagDataTypeRepository.findByIdAndUpdate as jest.Mock).mockResolvedValue(null);

      const result = await tagDataTypeService.deleteTagDataType(tagDataTypeId);

      expect(tagDataTypeRepository.findByIdAndUpdate).toHaveBeenCalledWith(tagDataTypeId, tagDataType);
      expect(result).toBeNull();
    });
  });
});
