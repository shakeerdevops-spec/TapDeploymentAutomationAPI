import { CreatePolicyCategoryDto, GetPolicyCategoriesDto, UpdatePolicyCategoryDto } from '@src/validators';

import { IPolicyCategoryDocument } from '@src/models/policyCategory.model';
import { PipelineStage } from 'mongoose';
import { PolicyCategory } from '@src/models';

class PolicyCategoryRepository {
  public async create(data: CreatePolicyCategoryDto): Promise<IPolicyCategoryDocument> {
    return PolicyCategory.create(data);
  }

  public async find(query: GetPolicyCategoriesDto): Promise<IPolicyCategoryDocument[]> {
    return PolicyCategory.find(query).exec();
  }

  public async findById(id: string): Promise<IPolicyCategoryDocument | null> {
    return PolicyCategory.findById(id).exec();
  }

  public async update(id: string, data: UpdatePolicyCategoryDto): Promise<IPolicyCategoryDocument | null> {
    return PolicyCategory.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  public async delete(id: string): Promise<IPolicyCategoryDocument | null> {
    return PolicyCategory.findByIdAndDelete(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IPolicyCategoryDocument[]> {
    return PolicyCategory.aggregate(pipeline).exec();
  }
}

export default PolicyCategoryRepository;
