import { CreateTagUnitsDto } from '@src/validators';
import { STATUSES } from '@src/constants';
import { TagUnits } from '@src/interfaces';
import { TagUnitsRepository } from '@src/repositories';

class TagUnitsService {
  private tagUnitsRepository: TagUnitsRepository;
  constructor(tagUnitsRepository: TagUnitsRepository = new TagUnitsRepository()) {
    this.tagUnitsRepository = tagUnitsRepository;
  }
  public async createTagUnits(tagUnitsData: CreateTagUnitsDto): Promise<TagUnits> {
    return this.tagUnitsRepository.createTagUnits(tagUnitsData);
  }

  public async getTagUnits(): Promise<TagUnits[]> {
    return this.tagUnitsRepository.find({ status: STATUSES.ACTIVE });
  }

  public async getTagUnitsById(id: string): Promise<TagUnits | null> {
    return this.tagUnitsRepository.findById(id);
  }

  public async updateTagUnits(tagId: string, updateData: Partial<TagUnits>): Promise<TagUnits | null> {
    return this.tagUnitsRepository.updateTagUnits(tagId, updateData);
  }

  public async deleteTagUnits(id: string): Promise<TagUnits | null> {
    return this.tagUnitsRepository.updateTagUnits(id, { status: STATUSES.INACTIVE });
  }
}

export default TagUnitsService;
