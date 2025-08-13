import { CreateModuleDto, UpdateModuleDto } from '@src/validators';
import { IModule, IModulesWithPermissions, IRoleModulePermission } from '@src/interfaces';
import { ModuleRepository, RolePermissionRepository } from '@src/repositories';
import { getModulesWithPermissionsAggregation, getRolePermissionsByRoleAggregation } from '@src/aggregations';

import Logger from '@src/common/logger/logger';
import { STATUSES } from '@src/constants';
import { getListOfIdsUpdateQuery } from '@src/queries';
import { mapPermissionsWithModules } from '@src/utils/rolePermissions.utils';

// import { getListOfIdsUpdateQuery } from '@src/queries';

class ModuleService {
  private moduleRepository: ModuleRepository;
  private rolePermissionRepository: RolePermissionRepository;

  constructor(
    moduleRepository: ModuleRepository = new ModuleRepository(),
    rolePermissionRepository: RolePermissionRepository = new RolePermissionRepository(),
  ) {
    this.moduleRepository = moduleRepository;
    this.rolePermissionRepository = rolePermissionRepository;
  }

  public async createModule(moduleData: CreateModuleDto): Promise<IModule> {
    Logger.info('Module - service - createModule');
    const formattedData = {
      ...moduleData,
      isChild: moduleData.parentModule ? true : false,
    };
    return this.moduleRepository.create(formattedData);
  }

  public async getModules(): Promise<IModule[]> {
    Logger.info('Module - service - getModules');
    return this.moduleRepository.find({ status: STATUSES.ACTIVE });
  }

  public async getModuleById(moduleId: string): Promise<IModule | null> {
    Logger.info('Module - service - getModuleById');
    return this.moduleRepository.findById(moduleId);
  }

  public async getRoleModulePermissions(roleId: string): Promise<IRoleModulePermission[]> {
    Logger.info('Module - service - getModulesWithPermissions');

    const getModulesAggregation = getModulesWithPermissionsAggregation();
    const allModules = (await this.moduleRepository.aggregate(
      getModulesAggregation,
    )) as unknown as IModulesWithPermissions[];
    const getRolePermissionsAggregation = getRolePermissionsByRoleAggregation(roleId, true);
    const rolePermissions = (await this.rolePermissionRepository.aggregate(
      getRolePermissionsAggregation,
    )) as unknown as IRoleModulePermission[];
    const resp = mapPermissionsWithModules(rolePermissions, allModules);
    return resp;
  }

  public async updateModule(moduleId: string, updateData: UpdateModuleDto): Promise<IModule | null> {
    Logger.info('Module - service - updateModule');
    const { permissions, ...rest } = updateData;
    const updateQuery: any = {};
    if (
      (permissions?.new && permissions?.new.length > 0) ||
      (permissions?.removed && permissions?.removed.length > 0)
    ) {
      updateQuery.$set = getListOfIdsUpdateQuery({
        field: 'permissions',
        new: permissions?.new || [],
        removed: permissions?.removed || [],
      });
    }
    updateQuery.$set = { ...updateQuery.$set, ...rest };
    return this.moduleRepository.updateOne(moduleId, updateQuery);
  }

  public async deleteModule(moduleId: string): Promise<IModule | null> {
    Logger.info('Module - service - deleteModule');
    return this.moduleRepository.update(moduleId, { status: STATUSES.INACTIVE });
  }
}

export default ModuleService;
