import { ObjectId } from '@src/models';

export interface IModule {
  name: string;
  activeIconUrl?: string;
  inActiveIconUrl?: string;
  path: string;
  position: number;
  parentModule?: ObjectId;
  permissions: ObjectId[];
  status: string;
  isChild?: boolean;
}

interface IPermission {
  id: string;
  name: string;
  selected: boolean;
}

export interface ISubModule {
  id: string;
  name: string;
  path: string;
  position: number;
  permissions: IPermission[];
}

export interface IModulesWithPermissions {
  id: string;
  name: string;
  activeIconUrl?: string;
  inActiveIconUrl?: string;
  path: string;
  position: number;
  subModules: ISubModule[];
  permissions: IPermission[];
}
