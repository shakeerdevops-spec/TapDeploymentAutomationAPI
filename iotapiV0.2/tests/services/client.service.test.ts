import {
  CLIENT_ID,
  CREATE_ADMIN_USER_DATA,
  CREATE_CLIENT_DATA,
  CREATE_CLIENT_RESP,
  GET_CLIENTS_RESPONSE,
  GET_CLIENT_DETAILS_RESP,
  GET_DETAILS_RESP,
  UPDATE_CLIENT_DATA,
} from '../mock';
import { CreateClientDto, UpdateClientDto } from '../../src/validators';

import ClientRepository from '../../src/repositories/client.repository';
import ClientService from '../../src/services/client.service';
import RoleRepository from '../../src/repositories/role.repository';
import { STATUSES } from '../../src/constants';
import UserService from '../../src/services/user.service';

jest.mock('../../src/repositories/client.repository.ts');
jest.mock('../../src/repositories/role.repository.ts');
jest.mock('../../src/services/user.service.ts');

describe('ClientService', () => {
  let clientRepository: jest.Mocked<ClientRepository>;
  let clientService: ClientService;
  let roleRepository: RoleRepository;
  let userService: UserService;

  beforeEach(() => {
    clientRepository = new ClientRepository() as jest.Mocked<ClientRepository>;
    roleRepository = new RoleRepository() as jest.Mocked<RoleRepository>;
    userService = new UserService() as jest.Mocked<UserService>;
    clientService = new ClientService(clientRepository, roleRepository, userService);
  });

  describe('createClient', () => {
    it('should create a client and return created client', async () => {
      const req = CREATE_CLIENT_DATA as CreateClientDto;

      const createdClient = { id: CLIENT_ID, ...req, status: STATUSES.ACTIVE };

      (clientRepository.createClient as jest.Mock).mockResolvedValue(createdClient);
      (roleRepository.findByName as jest.Mock).mockResolvedValue(GET_DETAILS_RESP);
      (userService.createUser as jest.Mock).mockResolvedValue(CREATE_CLIENT_RESP);

      const result = await clientService.createClient(req);

      expect(clientRepository.createClient).toHaveBeenCalledWith(req);
      expect(roleRepository.findByName).toHaveBeenCalledWith('Admin');

      await userService.createUser(CREATE_ADMIN_USER_DATA);

      expect(userService.createUser).toHaveBeenCalledWith(CREATE_ADMIN_USER_DATA);
      expect(result).toEqual(createdClient);
    });
  });

  describe('getClients', () => {
    it('should return a list of Clients', async () => {
      const Clients = GET_CLIENTS_RESPONSE;
      (clientRepository.find as jest.Mock).mockResolvedValue(Clients);

      const result = await clientService.getClients();

      expect(clientRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
      expect(result).toEqual(Clients);
    });
  });

  describe('getClientById', () => {
    it('should return a client by ID', async () => {
      const clientId = CLIENT_ID;

      const client = GET_CLIENT_DETAILS_RESP;
      (clientRepository.findById as jest.Mock).mockResolvedValue(client);

      const result = await clientService.getClientById(clientId);

      expect(clientRepository.findById).toHaveBeenCalledWith(CLIENT_ID);
      expect(result).toEqual(client);
    });

    it('should return null if client not found', async () => {
      const clientId = CLIENT_ID;

      (clientRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await clientService.getClientById(clientId);

      expect(clientRepository.findById).toHaveBeenCalledWith(CLIENT_ID);
      expect(result).toBeNull();
    });
  });

  describe('updateClient', () => {
    it('should update a client and return updated client', async () => {
      const clientId = CLIENT_ID;
      const reqData = UPDATE_CLIENT_DATA as UpdateClientDto;

      const updatedClient = { id: clientId, ...reqData };
      (clientRepository.updateClient as jest.Mock).mockResolvedValue(updatedClient);

      const result = await clientService.updateClient(clientId, reqData);

      expect(clientRepository.updateClient).toHaveBeenCalledWith(CLIENT_ID, reqData);
      expect(result).toEqual(updatedClient);
    });

    it('should return null if client not found', async () => {
      const clientId = CLIENT_ID;
      const reqData = UPDATE_CLIENT_DATA as UpdateClientDto;

      (clientRepository.updateClient as jest.Mock).mockResolvedValue(null);

      const result = await clientService.updateClient(clientId, reqData);

      expect(clientRepository.updateClient).toHaveBeenCalledWith(CLIENT_ID, reqData);
      expect(result).toBeNull();
    });
  });

  describe('deleteClient', () => {
    it('should delete a client and return success', async () => {
      const clientId = CLIENT_ID;
      const reqData = { status: STATUSES.INACTIVE } as UpdateClientDto;
      (clientRepository.updateClient as jest.Mock).mockResolvedValue({ id: clientId });

      const result = await clientService.deleteClient(clientId);

      expect(clientRepository.updateClient).toHaveBeenCalledWith(clientId, reqData);
      expect(result).toEqual({ id: clientId });
    });

    it('should return null if client not found', async () => {
      const clientId = CLIENT_ID;
      const reqData = { status: STATUSES.INACTIVE } as UpdateClientDto;
      (clientRepository.updateClient as jest.Mock).mockResolvedValue(null);

      const result = await clientService.deleteClient(clientId);

      expect(clientRepository.updateClient).toHaveBeenCalledWith(clientId, reqData);
      expect(result).toBeNull();
    });
  });
});
