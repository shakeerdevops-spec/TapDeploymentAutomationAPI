import { CreatePermissionDto, GetPermissionsDto, UpdatePermissionDto } from '@src/validators';

import { IPermissionDocument } from '@src/models/permission.model';
import { Permission } from '@src/models';
import { PipelineStage } from 'mongoose';

class PermissionRepository {
  public async create(data: CreatePermissionDto): Promise<IPermissionDocument> {
    return Permission.create(data);
  }

  public async find(query: GetPermissionsDto): Promise<IPermissionDocument[]> {
    return Permission.find(query).exec();
  }

  public async findById(id: string): Promise<IPermissionDocument | null> {
    return Permission.findById(id).exec();
  }

  public async update(id: string, data: UpdatePermissionDto): Promise<IPermissionDocument | null> {
    return Permission.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  public async delete(id: string): Promise<IPermissionDocument | null> {
    return Permission.findByIdAndDelete(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IPermissionDocument[]> {
    return Permission.aggregate(pipeline).exec();
  }
}

export default PermissionRepository;
