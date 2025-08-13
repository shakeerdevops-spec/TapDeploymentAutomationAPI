import { ISubModule } from './module.interface';
import { ObjectId } from '@src/models';

export interface IRolePermission {
  roleId: ObjectId;
  moduleId: ObjectId;
  permissions: ObjectId[];
  parentModule?: ObjectId;
  status: string;
}

interface IPermission {
  name: string;
  id: string;
}

export interface IRoleModulePermission {
  id: string;
  name?: string;
  activeIconUrl?: string;
  inActiveIconUrl?: string;
  path?: string;
  permissions: string[] | IPermission[];
  position?: number;
  subModules: ISubModule[] | null;
}
