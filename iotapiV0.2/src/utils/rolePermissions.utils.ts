import { IModulesWithPermissions, IRoleModulePermission } from '@src/interfaces';

const mapPermissionsWithModules = (
  providedRoleModulePermissions: IRoleModulePermission[],
  actualRoleModulePermissions: IModulesWithPermissions[],
): IModulesWithPermissions[] => {
  if (providedRoleModulePermissions.length > 0) {
    providedRoleModulePermissions.forEach((roleModulePermission: IRoleModulePermission) => {
      const module = actualRoleModulePermissions.find(
        (module) => module.id.toString() == roleModulePermission.id.toString(),
      );
      if (module) {
        if (roleModulePermission.subModules === null) {
          const providedPermissions = roleModulePermission.permissions as unknown as string[];
          if (providedPermissions.length > 0) {
            const actualPermissions = module.permissions;
            mapPermissions(actualPermissions, providedPermissions);
          }
        } else {
          const actualSubModules = module.subModules;
          const providedSubModules = roleModulePermission.subModules;
          providedSubModules.forEach((providedSubModule) => {
            const actualSubModule = actualSubModules.find(
              (actualSubModule) => actualSubModule.id.toString() == providedSubModule.id.toString(),
            );
            if (actualSubModule) {
              const actualPermissions = actualSubModule.permissions;
              const providedPermissions = providedSubModule.permissions as unknown as string[];
              mapPermissions(actualPermissions, providedPermissions);
            }
          });
        }
      }
    });
  }

  return actualRoleModulePermissions;
};

const mapPermissions = (actualPermissions: { id: string; selected: boolean }[], providedPermissions: string[]) => {
  actualPermissions.forEach((actualPermission) => {
    const isProvided = providedPermissions.find(
      (permission) => permission.toString() === actualPermission.id.toString(),
    );
    if (isProvided) {
      actualPermission.selected = true;
    }
  });
};
export { mapPermissionsWithModules };
