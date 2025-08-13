import { CreateTagUnitsDto, GetTagsUnitsDto, UpdateTagUnitsDto } from '@src/validators';

import { ITagUnitsDocument } from '@src/models/tagUnits.model';
import { PipelineStage } from 'mongoose';
import { TagUnitsModel } from '@src/models';

class TagUnitsRepository {
  async createTagUnits(data: CreateTagUnitsDto): Promise<ITagUnitsDocument> {
    return TagUnitsModel.create(data);
  }

  async find(query: GetTagsUnitsDto): Promise<ITagUnitsDocument[]> {
    return TagUnitsModel.find(query).exec();
  }

  async findById(id: string): Promise<ITagUnitsDocument | null> {
    return TagUnitsModel.findById(id).exec();
  }

  async updateTagUnits(id: string, data: UpdateTagUnitsDto): Promise<ITagUnitsDocument | null> {
    return TagUnitsModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<ITagUnitsDocument | null> {
    return TagUnitsModel.findByIdAndUpdate(id).exec();
  }

  async aggregate(pipeline: PipelineStage[]): Promise<ITagUnitsDocument[]> {
    return TagUnitsModel.aggregate(pipeline).exec();
  }
}

export default TagUnitsRepository;
