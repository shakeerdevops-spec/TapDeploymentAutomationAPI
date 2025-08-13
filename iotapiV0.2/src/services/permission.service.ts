import { CreatePermissionDto } from '@src/validators';
import { IPermission } from '@src/interfaces';
import { PermissionRepository } from '@src/repositories';
import { STATUSES } from '@src/constants';

class PermissionService {
  private permissionRepository: PermissionRepository;

  constructor(permissionRepository: PermissionRepository = new PermissionRepository()) {
    this.permissionRepository = permissionRepository;
  }

  public async createPermission(permissionData: CreatePermissionDto): Promise<IPermission> {
    return this.permissionRepository.create(permissionData);
  }

  public async getPermissions(): Promise<IPermission[]> {
    return this.permissionRepository.find({ status: STATUSES.ACTIVE });
  }

  public async getPermissionById(permissionId: string): Promise<IPermission | null> {
    return this.permissionRepository.findById(permissionId);
  }

  public async updatePermission(permissionId: string, updateData: Partial<IPermission>): Promise<IPermission | null> {
    return this.permissionRepository.update(permissionId, updateData);
  }

  public async deletePermission(permissionId: string): Promise<IPermission | null> {
    return this.permissionRepository.update(permissionId, { status: STATUSES.INACTIVE });
  }
}

export default PermissionService;
