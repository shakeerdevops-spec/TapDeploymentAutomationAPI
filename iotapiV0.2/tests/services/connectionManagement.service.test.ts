import {
  CONNECTION_MANAGEMENT_ID,
  CREATE_CONNECTION_MANAGEMENT_DATA,
  GET_CONNECTION_MANAGEMENT_DETAILS_RESP,
  GET_CONNECTION_MANAGEMENT_RESPONSE,
  UPDATE_CONNECTION_MANAGEMENT_DATA,
} from '../mock/connectionManagement.mock';
import {
  CreateConnectionManagementDto,
  UpdateConnectionManagementDto,
} from '../../src/validators/connectionManagement.validator';

import ConnectionManagementRepository from '../../src/repositories/connectionManagement.repository';
import ConnectionManagementService from '../../src/services/connectionManagement.service';
import { IConnectionManagementDocument } from '../../src/models/connectionManagement.model';
import { STATUSES } from '../../src/constants';

jest.mock('../../src/repositories/connectionManagement.repository.ts');

describe('ConnectionManagementService', () => {
  let connectionManagementRepository: jest.Mocked<ConnectionManagementRepository>;
  let connectionManagementService: ConnectionManagementService;

  beforeEach(() => {
    connectionManagementRepository =
      new ConnectionManagementRepository() as jest.Mocked<ConnectionManagementRepository>;
    connectionManagementService = new ConnectionManagementService(connectionManagementRepository);
  });
  describe('createConnectionManagement', () => {
    it('should create a ConnectionManagement  successfully', async () => {
      const ConnectionManagementData = CREATE_CONNECTION_MANAGEMENT_DATA as CreateConnectionManagementDto;
      const createdConnectionManagement = {
        id: CONNECTION_MANAGEMENT_ID,
        ...ConnectionManagementData,
        status: STATUSES.ACTIVE,
      };

      (connectionManagementRepository.createConnectionManagement as jest.Mock).mockResolvedValue(
        createdConnectionManagement,
      );

      const result = await connectionManagementService.createConnectionManagement(ConnectionManagementData);

      expect(connectionManagementRepository.createConnectionManagement).toHaveBeenCalledWith({
        ...ConnectionManagementData,
      });
      expect(result).toEqual(createdConnectionManagement);
    });

    it('should throw an error if creation fails', async () => {
      const ConnectionManagementData: CreateConnectionManagementDto = {
        deviceId: '66d69daadc6c6d4e6409b317',
        communicationProtocolId: '66d2ba8c311b764f7f59f91d',
        gateWayId: '66d6ead29b1baf4bb10fc5f6',
      };

      (connectionManagementRepository.createConnectionManagement as jest.Mock).mockRejectedValue(
        new Error('Failed to create ConnectionManagement '),
      );

      await expect(connectionManagementService.createConnectionManagement(ConnectionManagementData)).rejects.toThrow(
        'Failed to create ConnectionManagement ',
      );
    });
  });

  describe('getConnectionManagement', () => {
    it('should return a list of ConnectionManagement', async () => {
      const ConnectionManagementTypes = GET_CONNECTION_MANAGEMENT_RESPONSE;

      (connectionManagementRepository.find as jest.Mock).mockResolvedValue(ConnectionManagementTypes);

      const result = await connectionManagementService.getConnectionManagement();

      expect(connectionManagementRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
      expect(result).toEqual(ConnectionManagementTypes);
    });
  });

  describe('getConnectionManagementById', () => {
    it('should return a process ConnectionManagement  by ID', async () => {
      const ConnectionManagementId = CONNECTION_MANAGEMENT_ID as string;
      const ConnectionManagement = GET_CONNECTION_MANAGEMENT_DETAILS_RESP as Partial<IConnectionManagementDocument>;

      (connectionManagementRepository.findById as jest.Mock).mockResolvedValue(
        ConnectionManagement as IConnectionManagementDocument,
      );

      const result = await connectionManagementService.getConnectionManagementById(ConnectionManagementId);

      expect(connectionManagementRepository.findById).toHaveBeenCalledWith(ConnectionManagementId);
      expect(result).toEqual(ConnectionManagement);
    });

    it('should return null if ConnectionManagement   not found', async () => {
      const ConnectionManagementId = CONNECTION_MANAGEMENT_ID as string;

      (connectionManagementRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await connectionManagementService.getConnectionManagementById(ConnectionManagementId);

      expect(connectionManagementRepository.findById).toHaveBeenCalledWith(ConnectionManagementId);
      expect(result).toBeNull();
    });
  });

  describe('updateConnectionManagement', () => {
    it('should update a ConnectionManagement  successfully', async () => {
      const ConnectionManagementId = CONNECTION_MANAGEMENT_ID;
      const updateData = UPDATE_CONNECTION_MANAGEMENT_DATA as UpdateConnectionManagementDto;
      const updatedConnectionManagement = {
        id: ConnectionManagementId,
        ...updateData,
      } as Partial<IConnectionManagementDocument>;

      (connectionManagementRepository.updateConnectionManagement as jest.Mock).mockResolvedValue(
        updatedConnectionManagement as IConnectionManagementDocument,
      );

      const result = await connectionManagementService.updateConnectionManagement(ConnectionManagementId, updateData);

      expect(connectionManagementRepository.updateConnectionManagement).toHaveBeenCalledWith(
        ConnectionManagementId,
        updateData,
      );
      expect(result).toEqual(updatedConnectionManagement);
    });

    it('should return null if update fails', async () => {
      const ConnectionManagementId = CONNECTION_MANAGEMENT_ID as string;
      const updateData = UPDATE_CONNECTION_MANAGEMENT_DATA as UpdateConnectionManagementDto;

      (connectionManagementRepository.updateConnectionManagement as jest.Mock).mockResolvedValue(null);

      const result = await connectionManagementService.updateConnectionManagement(ConnectionManagementId, updateData);

      expect(connectionManagementRepository.updateConnectionManagement).toHaveBeenCalledWith(
        ConnectionManagementId,
        updateData,
      );
      expect(result).toBeNull();
    });
  });

  describe('deleteConnectionManagement', () => {
    it('should delete a ConnectionManagement  successfully', async () => {
      const ConnectionManagementId = CONNECTION_MANAGEMENT_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateConnectionManagementDto;
      (connectionManagementRepository.updateConnectionManagement as jest.Mock).mockResolvedValue({
        id: ConnectionManagementId,
      } as Partial<IConnectionManagementDocument>);

      const result = await connectionManagementService.deleteConnectionManagement(ConnectionManagementId);

      expect(connectionManagementRepository.updateConnectionManagement).toHaveBeenCalledWith(
        ConnectionManagementId,
        reqData,
      );
      expect(result).toEqual({ id: ConnectionManagementId });
    });

    it('should return null if delete fails', async () => {
      const ConnectionManagementId = CONNECTION_MANAGEMENT_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateConnectionManagementDto;
      (connectionManagementRepository.updateConnectionManagement as jest.Mock).mockResolvedValue(null);

      const result = await connectionManagementService.deleteConnectionManagement(ConnectionManagementId);

      expect(connectionManagementRepository.updateConnectionManagement).toHaveBeenCalledWith(
        ConnectionManagementId,
        reqData,
      );
      expect(result).toBeNull();
    });
  });
});
