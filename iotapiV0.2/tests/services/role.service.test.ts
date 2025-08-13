import { CREATE_ROLE_DATA, GET_DETAILS_RESP, GET_ROLES_RESPONSE, ROLE_ID } from '../mock';
import { CreateRoleDto, UpdateRoleDto } from '../../src/validators';

import RoleRepository from '../../src/repositories/role.repository';
import RoleService from '../../src/services/role.service';
import { STATUSES } from '../../src/constants';

jest.mock('../../src/repositories/role.repository.ts');

describe('RoleService', () => {
  let roleRepository: jest.Mocked<RoleRepository>;
  let roleService: RoleService;

  beforeEach(() => {
    roleRepository = new RoleRepository() as jest.Mocked<RoleRepository>;
    roleService = new RoleService(roleRepository);
  });

  describe('createRole', () => {
    it('should create a role and return created role', async () => {
      const req = CREATE_ROLE_DATA as CreateRoleDto;

      const createdRole = { id: ROLE_ID, ...req, status: STATUSES.ACTIVE };
      (roleRepository.createRole as jest.Mock).mockResolvedValue(createdRole);

      const result = await roleService.createRole(req);

      expect(roleRepository.createRole).toHaveBeenCalledWith(req);
      expect(result).toEqual(createdRole);
    });
  });

  describe('getRoles', () => {
    it('should return a list of roles', async () => {
      const roles = GET_ROLES_RESPONSE;
      (roleRepository.find as jest.Mock).mockResolvedValue(roles);

      const result = await roleService.getRoles();

      expect(roleRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
      expect(result).toEqual(roles);
    });
  });

  describe('getRoleById', () => {
    it('should return a role by ID', async () => {
      const roleId = ROLE_ID as string;

      const role = GET_DETAILS_RESP;
      (roleRepository.findById as jest.Mock).mockResolvedValue(role);

      const result = await roleService.getRoleById(roleId);

      expect(roleRepository.findById).toHaveBeenCalledWith(ROLE_ID);
      expect(result).toEqual(role);
    });

    it('should return null if role not found', async () => {
      const roleId = ROLE_ID as string;

      (roleRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await roleService.getRoleById(roleId);

      expect(roleRepository.findById).toHaveBeenCalledWith(ROLE_ID);
      expect(result).toBeNull();
    });
  });

  describe('updateRole', () => {
    it('should update a role and return updated role', async () => {
      const roleId = ROLE_ID;
      const reqData = { name: 'Admin', status: STATUSES.ACTIVE } as UpdateRoleDto;

      const updatedRole = { id: roleId, ...reqData };
      (roleRepository.updateRole as jest.Mock).mockResolvedValue(updatedRole);

      const result = await roleService.updateRole(roleId, reqData);

      expect(roleRepository.updateRole).toHaveBeenCalledWith(ROLE_ID, reqData);
      expect(result).toEqual(updatedRole);
    });

    it('should return null if role not found', async () => {
      const roleId = ROLE_ID as string;
      const reqData = { name: 'Admin', status: STATUSES.ACTIVE } as UpdateRoleDto;

      (roleRepository.updateRole as jest.Mock).mockResolvedValue(null);

      const result = await roleService.updateRole(roleId, reqData);

      expect(roleRepository.updateRole).toHaveBeenCalledWith(ROLE_ID, reqData);
      expect(result).toBeNull();
    });
  });

  describe('deleteRole', () => {
    it('should delete a role and return success', async () => {
      const roleId = ROLE_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateRoleDto;
      (roleRepository.updateRole as jest.Mock).mockResolvedValue({ id: roleId });

      const result = await roleService.deleteRole(roleId);

      expect(roleRepository.updateRole).toHaveBeenCalledWith(roleId, reqData);
      expect(result).toEqual({ id: roleId });
    });

    it('should return null if role not found', async () => {
      const roleId = ROLE_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateRoleDto;
      (roleRepository.updateRole as jest.Mock).mockResolvedValue(null);

      const result = await roleService.deleteRole(roleId);

      expect(roleRepository.updateRole).toHaveBeenCalledWith(roleId, reqData);
      expect(result).toBeNull();
    });
  });
});
