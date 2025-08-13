import { IRolePermission } from '@src/interfaces';
import Logger from '@src/common/logger/logger';
import { RolePermissionRepository } from '@src/repositories';
import { UpdateRolePermissionDto } from '@src/validators';
import { getRolePermissionsByRoleAggregation } from '@src/aggregations';

class RolePermissionService {
  private rolePermissionRepository: RolePermissionRepository;

  constructor(rolePermissionRepository: RolePermissionRepository = new RolePermissionRepository()) {
    this.rolePermissionRepository = rolePermissionRepository;
  }

  public async getRolePermissionsForRole(roleId: string): Promise<IRolePermission[]> {
    Logger.info('RolePermissions - services - getRolePermissionsForRole');
    const aggregation = getRolePermissionsByRoleAggregation(roleId);
    return this.rolePermissionRepository.aggregate(aggregation);
  }

  public async getRolePermissionById(rolePermissionId: string): Promise<IRolePermission | null> {
    Logger.info('RolePermissions - services - getRolePermissionById');
    return this.rolePermissionRepository.findById(rolePermissionId);
  }

  public async updateRolePermission(updateData: UpdateRolePermissionDto): Promise<IRolePermission | null> {
    Logger.info('RolePermissions - services - updateRolePermission');
    const { permissions } = updateData;
    const updateOperations: any = [];
    if (permissions.length > 0) {
      permissions.forEach((record) => {
        updateOperations.push({
          updateOne: {
            filter: { roleId: record.roleId, moduleId: record.moduleId },
            update: record,
            upsert: true,
          },
        });
      });
    }
    return this.rolePermissionRepository.bulkWrite(updateOperations);
  }
}

export default RolePermissionService;
