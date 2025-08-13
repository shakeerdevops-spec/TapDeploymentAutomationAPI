import { CreateRoleDto, GetRolesDto, UpdateRoleDto } from '@src/validators';

import { IRoleDocument } from '@src/models/role.model';
import { PipelineStage } from 'mongoose';
import { Role } from '@src/models';

class RoleRepository {
  public async createRole(data: CreateRoleDto): Promise<IRoleDocument> {
    return Role.create(data);
  }

  public async find(query: GetRolesDto): Promise<IRoleDocument[]> {
    return Role.find(query).exec();
  }

  public async findById(id: string): Promise<IRoleDocument | null> {
    return Role.findById(id).exec();
  }

  public async findByName(name: string): Promise<IRoleDocument | null> {
    return Role.findOne({ name }).exec();
  }

  public async updateRole(id: string, data: UpdateRoleDto): Promise<IRoleDocument | null> {
    return Role.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  public async delete(id: string): Promise<IRoleDocument | null> {
    return Role.findByIdAndDelete(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IRoleDocument[]> {
    return Role.aggregate(pipeline).exec();
  }
}

export default RoleRepository;
