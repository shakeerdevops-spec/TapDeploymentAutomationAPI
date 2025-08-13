import {
  CREATE_COMMUNICATION_PROTOCOL_DATA,
  GET_COMMUNICATION_PROTOCOL_DETAILS_RESP,
  GET_COMMUNICATION_PROTOCOL_RESPONSE,
  PROTOCOL_ID,
  UPDATE_COMMUNICATION_PROTOCOL_DATA,
} from '../mock/communicationProtocol.mock';
import {
  CreateCommunicationProtocolDto,
  UpdateCommunicationProtocolDto,
} from '../../src/validators/communicationProtocol.validator';

import CommunicationProtocolRepository from '../../src/repositories/communicationProtocol.repository';
import CommunicationProtocolService from '../../src/services/communicationProtocol.service';
import { ICommunicationProtocolDocument } from '../../src/models/communicationProtocol.model';
import { STATUSES } from '../../src/constants';

jest.mock('../../src/repositories/communicationProtocol.repository');

describe('CommunicationProtocolsService', () => {
  let communicationProtocolRepository: jest.Mocked<CommunicationProtocolRepository>;
  let communicationProtocolService: CommunicationProtocolService;

  beforeEach(() => {
    communicationProtocolRepository =
      new CommunicationProtocolRepository() as jest.Mocked<CommunicationProtocolRepository>;
    communicationProtocolService = new CommunicationProtocolService(communicationProtocolRepository);
  });
  describe('createCommunicationProtocol', () => {
    it('should create a communication protocol successfully', async () => {
      const protocolData = CREATE_COMMUNICATION_PROTOCOL_DATA;
      const createdProtocol = {
        id: PROTOCOL_ID,
        ...protocolData,
      } as Partial<ICommunicationProtocolDocument>;

      (communicationProtocolRepository.createCommunicationProtocol as jest.Mock).mockResolvedValue(createdProtocol);

      const result = await communicationProtocolService.createCommunicationProtocol(protocolData);

      expect(communicationProtocolRepository.createCommunicationProtocol).toHaveBeenCalledWith(protocolData);
      expect(result).toEqual(createdProtocol);
    });

    it('should throw an error if creation fails', async () => {
      const protocolData: CreateCommunicationProtocolDto = {
        protocolName: 'IOT',
        port: true,
        ipAddress: true,
        registerNumber: true,
        unitId: true,
        baudRate: true,
      };

      (communicationProtocolRepository.createCommunicationProtocol as jest.Mock).mockRejectedValue(
        new Error('Failed to create protocol'),
      );

      await expect(communicationProtocolService.createCommunicationProtocol(protocolData)).rejects.toThrow(
        'Failed to create protocol',
      );
    });
  });

  describe('CommunicationProtocolService', () => {
    describe('getCommunicationProtocol', () => {
      it('should return a list of communication protocols', async () => {
        const protocols = GET_COMMUNICATION_PROTOCOL_RESPONSE;

        (communicationProtocolRepository.find as jest.Mock).mockResolvedValue(protocols);

        const result = await communicationProtocolService.getCommunicationProtocol();

        expect(communicationProtocolRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
        expect(result).toEqual(protocols);
      });
    });
  });

  describe('getCommunicationProtocolById', () => {
    it('should return a communication protocol by ID', async () => {
      const protocolId = PROTOCOL_ID as string;
      const protocol = GET_COMMUNICATION_PROTOCOL_DETAILS_RESP as Partial<ICommunicationProtocolDocument>;

      (communicationProtocolRepository.findById as jest.Mock).mockResolvedValue(
        protocol as ICommunicationProtocolDocument,
      );

      const result = await communicationProtocolService.getCommunicationProtocolById(protocolId);

      expect(communicationProtocolRepository.findById).toHaveBeenCalledWith(protocolId);
      expect(result).toEqual(protocol);
    });

    it('should return null if protocol not found', async () => {
      const protocolId = PROTOCOL_ID as string;

      (communicationProtocolRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await communicationProtocolService.getCommunicationProtocolById(protocolId);

      expect(communicationProtocolRepository.findById).toHaveBeenCalledWith(protocolId);
      expect(result).toBeNull();
    });
  });

  describe('updateCommunicationProtocol', () => {
    it('should update a communication protocol successfully', async () => {
      const protocolId = PROTOCOL_ID as string;
      const updateData = UPDATE_COMMUNICATION_PROTOCOL_DATA as UpdateCommunicationProtocolDto;
      const updatedProtocol = {
        id: protocolId,
        ...updateData,
      } as Partial<ICommunicationProtocolDocument>;

      (communicationProtocolRepository.updateCommunicationProtocol as jest.Mock).mockResolvedValue(
        updatedProtocol as ICommunicationProtocolDocument,
      );

      const result = await communicationProtocolService.updateCommunicationProtocol(protocolId, updateData);

      expect(communicationProtocolRepository.updateCommunicationProtocol).toHaveBeenCalledWith(protocolId, updateData);
      expect(result).toEqual(updatedProtocol);
    });

    it('should return null if update fails', async () => {
      const protocolId = PROTOCOL_ID as string;
      const updateData = UPDATE_COMMUNICATION_PROTOCOL_DATA as UpdateCommunicationProtocolDto;

      (communicationProtocolRepository.updateCommunicationProtocol as jest.Mock).mockResolvedValue(null);

      const result = await communicationProtocolService.updateCommunicationProtocol(protocolId, updateData);

      expect(communicationProtocolRepository.updateCommunicationProtocol).toHaveBeenCalledWith(protocolId, updateData);
      expect(result).toBeNull();
    });
  });

  describe('deleteCommunicationProtocol', () => {
    it('should delete a communication protocol successfully', async () => {
      const protocolId = PROTOCOL_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateCommunicationProtocolDto;
      (communicationProtocolRepository.updateCommunicationProtocol as jest.Mock).mockResolvedValue({
        id: protocolId,
      } as Partial<ICommunicationProtocolDocument>);

      const result = await communicationProtocolService.deleteCommunicationProtocol(protocolId);

      expect(communicationProtocolRepository.updateCommunicationProtocol).toHaveBeenCalledWith(protocolId, reqData);
      expect(result).toEqual({ id: protocolId });
    });

    it('should return null if delete fails', async () => {
      const protocolId = PROTOCOL_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateCommunicationProtocolDto;
      (communicationProtocolRepository.updateCommunicationProtocol as jest.Mock).mockResolvedValue(null);

      const result = await communicationProtocolService.deleteCommunicationProtocol(protocolId);

      expect(communicationProtocolRepository.updateCommunicationProtocol).toHaveBeenCalledWith(protocolId, reqData);
      expect(result).toBeNull();
    });
  });
});
