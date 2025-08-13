import { GetRolePermissionsDto } from '@src/validators';
import { IRolePermissionDocument } from '@src/models/rolePermission.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';
import { RolePermission } from '@src/models';

class RolePermissionRepository {
  public async find(query: GetRolePermissionsDto): Promise<IRolePermissionDocument[]> {
    Logger.info('RolePermission - repositories - find');
    return RolePermission.find(query).exec();
  }

  public async findById(id: string): Promise<IRolePermissionDocument | null> {
    Logger.info('RolePermission - repositories - findById');
    return RolePermission.findById(id).exec();
  }

  public async bulkWrite(operations: any[]): Promise<any> {
    Logger.info('RolePermission - repositories - bulkWrite');
    return RolePermission.bulkWrite(operations);
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IRolePermissionDocument[]> {
    Logger.info('RolePermission - repositories - aggregate');
    return RolePermission.aggregate(pipeline).exec();
  }
}
export default RolePermissionRepository;
