import { CreatePolicyDto, GetPoliciesDto, UpdatePolicyDto } from '@src/validators';

import { IPolicyDocument } from '@src/models/policy.model';
import { PipelineStage } from 'mongoose';
import { Policy } from '@src/models';

class PolicyRepository {
  public async create(data: CreatePolicyDto): Promise<IPolicyDocument> {
    return Policy.create(data);
  }

  public async find(query: GetPoliciesDto): Promise<IPolicyDocument[]> {
    return Policy.find(query).exec();
  }

  public async findById(id: string): Promise<IPolicyDocument | null> {
    return Policy.findById(id).exec();
  }

  public async update(id: string, data: UpdatePolicyDto): Promise<IPolicyDocument | null> {
    return Policy.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  public async delete(id: string): Promise<IPolicyDocument | null> {
    return Policy.findByIdAndDelete(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IPolicyDocument[]> {
    return Policy.aggregate(pipeline).exec();
  }
}

export default PolicyRepository;
