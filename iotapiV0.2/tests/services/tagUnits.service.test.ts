import {
  CREATE_TAG_UNITS_DATA,
  GET_TAG_UNITS_DETAILS_RESP,
  GET_TAG_UNITS_RESPONSE,
  TAG_UNITS_ID,
  UPDATE_TAG_UNITS_DATA,
} from '../mock/tagUnits.mock';
import { CreateTagUnitsDto, UpdateTagUnitsDto } from '../../src/validators/tagUnits.validator';

import { ITagUnitsDocument } from '../../src/models/tagUnits.model';
import { STATUSES } from '../../src/constants';
import TagUnitsRepository from '../../src/repositories/tagUnits.repository';
import TagUnitsService from '../../src/services/tagUnits.service';

jest.mock('../../src/repositories/tagUnits.repository.ts');

describe('TagUnitsService', () => {
  let tagUnitsRepository: jest.Mocked<TagUnitsRepository>;
  let tagUnitsService: TagUnitsService;

  beforeEach(() => {
    tagUnitsRepository = new TagUnitsRepository() as jest.Mocked<TagUnitsRepository>;
    tagUnitsService = new TagUnitsService(tagUnitsRepository);
  });
  describe('createTagUnits', () => {
    it('should create a tag Units successfully', async () => {
      const tagUnitsData = CREATE_TAG_UNITS_DATA as CreateTagUnitsDto;
      const createdTagUnits = {
        TAG_UNITS_ID,
        ...tagUnitsData,
      } as Partial<ITagUnitsDocument>;

      (tagUnitsRepository.createTagUnits as jest.Mock).mockResolvedValue(createdTagUnits);

      const result = await tagUnitsService.createTagUnits(tagUnitsData);

      expect(tagUnitsRepository.createTagUnits).toHaveBeenCalledWith(tagUnitsData);
      expect(result).toEqual(createdTagUnits);
    });

    it('should throw an error if creation fails', async () => {
      const tagUnitsData: CreateTagUnitsDto = {
        name: 'processParameter',
        units: 'processParameter units',
      };

      (tagUnitsRepository.createTagUnits as jest.Mock).mockRejectedValue(new Error('Failed to create tag Units'));

      await expect(tagUnitsService.createTagUnits(tagUnitsData)).rejects.toThrow('Failed to create tag Units');
    });
  });

  describe('getTagUnits', () => {
    it('should return a list of tag Unitss', async () => {
      const tagUnitss = GET_TAG_UNITS_RESPONSE;

      (tagUnitsRepository.find as jest.Mock).mockResolvedValue(tagUnitss);

      const result = await tagUnitsService.getTagUnits();

      expect(tagUnitsRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
      expect(result).toEqual(tagUnitss);
    });
  });

  describe('getTagUnitsById', () => {
    it('should return a process tag Units by ID', async () => {
      const tagUnitsId = TAG_UNITS_ID as string;
      const tagUnits = GET_TAG_UNITS_DETAILS_RESP as Partial<ITagUnitsDocument>;

      (tagUnitsRepository.findById as jest.Mock).mockResolvedValue(tagUnits as ITagUnitsDocument);

      const result = await tagUnitsService.getTagUnitsById(tagUnitsId);

      expect(tagUnitsRepository.findById).toHaveBeenCalledWith(tagUnitsId);
      expect(result).toEqual(tagUnits);
    });

    it('should return null if tag Units  not found', async () => {
      const tagUnitsId = TAG_UNITS_ID as string;

      (tagUnitsRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await tagUnitsService.getTagUnitsById(tagUnitsId);

      expect(tagUnitsRepository.findById).toHaveBeenCalledWith(tagUnitsId);
      expect(result).toBeNull();
    });
  });

  describe('updateTagUnits', () => {
    it('should update a tag Units successfully', async () => {
      const tagUnitsId = TAG_UNITS_ID;
      const updateData = UPDATE_TAG_UNITS_DATA as UpdateTagUnitsDto;
      const updatedTagUnits = {
        id: tagUnitsId,
        ...updateData,
      } as Partial<ITagUnitsDocument>;

      (tagUnitsRepository.updateTagUnits as jest.Mock).mockResolvedValue(updatedTagUnits as ITagUnitsDocument);

      const result = await tagUnitsService.updateTagUnits(tagUnitsId, updateData);

      expect(tagUnitsRepository.updateTagUnits).toHaveBeenCalledWith(tagUnitsId, updateData);
      expect(result).toEqual(updatedTagUnits);
    });

    it('should return null if update fails', async () => {
      const tagUnitsId = TAG_UNITS_ID as string;
      const updateData = UPDATE_TAG_UNITS_DATA as UpdateTagUnitsDto;

      (tagUnitsRepository.updateTagUnits as jest.Mock).mockResolvedValue(null);

      const result = await tagUnitsService.updateTagUnits(tagUnitsId, updateData);

      expect(tagUnitsRepository.updateTagUnits).toHaveBeenCalledWith(tagUnitsId, updateData);
      expect(result).toBeNull();
    });
  });

  describe('deleteTagUnits', () => {
    it('should delete a tag Units successfully', async () => {
      const tagUnitsId = TAG_UNITS_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateTagUnitsDto;
      (tagUnitsRepository.updateTagUnits as jest.Mock).mockResolvedValue({
        id: tagUnitsId,
      } as Partial<ITagUnitsDocument>);

      const result = await tagUnitsService.deleteTagUnits(tagUnitsId);

      expect(tagUnitsRepository.updateTagUnits).toHaveBeenCalledWith(tagUnitsId, reqData);
      expect(result).toEqual({ id: tagUnitsId });
    });

    it('should return null if delete fails', async () => {
      const tagUnitsId = TAG_UNITS_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateTagUnitsDto;
      (tagUnitsRepository.updateTagUnits as jest.Mock).mockResolvedValue(null);

      const result = await tagUnitsService.deleteTagUnits(tagUnitsId);

      expect(tagUnitsRepository.updateTagUnits).toHaveBeenCalledWith(tagUnitsId, reqData);
      expect(result).toBeNull();
    });
  });
});
