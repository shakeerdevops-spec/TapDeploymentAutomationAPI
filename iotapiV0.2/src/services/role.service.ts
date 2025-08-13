import { CreateRoleDto, GetRolesDto } from '@src/validators';

import { IRole } from '@src/interfaces';
import { IUserDocument } from '@src/models/user.model';
import { Request } from 'express';
import { RoleRepository } from '@src/repositories';
import { STATUSES } from '@src/constants';
import { getRolesAggregation } from '@src/aggregations';

class RoleService {
  private roleRepository: RoleRepository;

  constructor(roleRepository: RoleRepository = new RoleRepository()) {
    this.roleRepository = roleRepository;
  }
  public async createRole(roleData: CreateRoleDto): Promise<IRole> {
    return this.roleRepository.createRole(roleData);
  }

  public async getRoles(req: Request): Promise<IRole[]> {
    const { searchValue = '', status = STATUSES.ACTIVE } = req.query as unknown as GetRolesDto;
    const user = req.user as unknown as IUserDocument;
    const clientId = user.clientId as unknown as string;
    const aggregation = getRolesAggregation({ clientId, searchValue: searchValue.trim(), status });
    return this.roleRepository.aggregate(aggregation);
  }

  public async getRoleById(roleId: string): Promise<IRole | null> {
    return this.roleRepository.findById(roleId);
  }

  public async updateRole(roleId: string, updateData: Partial<IRole>): Promise<IRole | null> {
    return this.roleRepository.updateRole(roleId, updateData);
  }

  public async deleteRole(roleId: string): Promise<IRole | null> {
    return this.roleRepository.updateRole(roleId, { status: STATUSES.INACTIVE });
  }
}

export default RoleService;
