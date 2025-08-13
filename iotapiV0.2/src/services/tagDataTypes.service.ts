import { CreateTagDataTypesDto } from '@src/validators';
import { ITagDataTypes } from '@src/interfaces';
import Logger from '@src/common/logger/logger';
import { STATUSES } from '@src/constants';
import { TagDataTypesRepository } from '@src/repositories';

class TagDataTypesService {
  private tagDataTypesRepository: TagDataTypesRepository;
  constructor(tagDataTypesRepository: TagDataTypesRepository = new TagDataTypesRepository()) {
    this.tagDataTypesRepository = tagDataTypesRepository;
  }
  public async createTagDataType(data: CreateTagDataTypesDto): Promise<ITagDataTypes> {
    Logger.info('TagDataTypes - service - createTagDataTypes');
    return this.tagDataTypesRepository.create(data);
  }

  public async getTagDataType(): Promise<ITagDataTypes[]> {
    Logger.info('TagDataTypes - service - getTagDataTypes');
    return this.tagDataTypesRepository.find({ status: STATUSES.ACTIVE });
  }

  public async getTagDataTypeById(id: string): Promise<ITagDataTypes | null> {
    Logger.info('TagDataTypes - service - getTagDataTypesById');
    return this.tagDataTypesRepository.findById(id);
  }

  public async updateTagDataType(id: string, updateData: Partial<ITagDataTypes>): Promise<ITagDataTypes | null> {
    Logger.info('TagDataTypes - service - updateTagDataTypes');
    return this.tagDataTypesRepository.findByIdAndUpdate(id, updateData);
  }

  public async deleteTagDataType(id: string): Promise<ITagDataTypes | null> {
    Logger.info('TagDataTypes - service - deleteTagDataTypes');
    return this.tagDataTypesRepository.findByIdAndUpdate(id, { status: STATUSES.INACTIVE });
  }
}

export default TagDataTypesService;
