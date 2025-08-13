import { ClientRepository, RoleRepository } from '@src/repositories';
import { CreateClientDto, CreateUserDto } from '@src/validators';
import { ROLES, STATUSES } from '@src/constants';

import { IClient } from '@src/interfaces';
import { Request } from 'express';
import { UserService } from '@src/services';

class ClientService {
  private clientRepository: ClientRepository;
  private roleRepository: RoleRepository;
  private userService: UserService;

  constructor(
    clientRepository: ClientRepository = new ClientRepository(),
    roleRepository: RoleRepository = new RoleRepository(),
    userService: UserService = new UserService(),
  ) {
    this.clientRepository = clientRepository;
    this.roleRepository = roleRepository;
    this.userService = userService;
  }

  public async createClient(req: Request): Promise<IClient> {
    const clientData: CreateClientDto = req.body;
    const createClientResp = await this.clientRepository.createClient(clientData);
    if (createClientResp) {
      const adminRoleResp = await this.roleRepository.findByName(ROLES.ADMIN);
      if (adminRoleResp) {
        const data: CreateUserDto = {
          clientId: createClientResp?._id as unknown as string,
          fullName: clientData?.clientName,
          mobileNumber: clientData?.mobileNumber,
          whatsappNumber: clientData?.mobileNumber,
          userId: adminRoleResp.name,
          email: clientData?.email,
          roleId: adminRoleResp._id as unknown as string,
        };
        req.body = data;
        await this.userService.createUser(req);
      }
    }
    return createClientResp;
  }

  public async getClients(): Promise<IClient[]> {
    return this.clientRepository.find({ status: STATUSES.ACTIVE });
  }

  public async getClientById(clientId: string): Promise<IClient | null> {
    return this.clientRepository.findById(clientId);
  }

  public async updateClient(clientId: string, updateData: Partial<IClient>): Promise<IClient | null> {
    return this.clientRepository.updateClient(clientId, updateData);
  }

  public async deleteClient(clientId: string): Promise<IClient | null> {
    return this.clientRepository.updateClient(clientId, { status: STATUSES.INACTIVE });
  }
}

export default ClientService;
