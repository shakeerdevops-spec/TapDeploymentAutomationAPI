import {
  CREATE_GATEWAY_DATA,
  GATEWAY_ID,
  GET_GATEWAYS_RESPONSE,
  GET_GATEWAY_DETAILS_RESP,
  UPDATE_GATEWAY_DATA,
  USER,
} from '../mock';
import { CreateGatewayDto, UpdateGatewayDto } from '../../src/validators';

import GatewayRepository from '../../src/repositories/gateway.repository';
import GatewayService from '../../src/services/gateway.service';
import { IUserDocument } from '../../src/models/user.model';
import { STATUSES } from '../../src/constants';

jest.mock('../../src/repositories/gateway.repository.ts');

describe('GatewayService', () => {
  let gatewayRepository: jest.Mocked<GatewayRepository>;
  let gatewayService: GatewayService;

  beforeEach(() => {
    gatewayRepository = new GatewayRepository() as jest.Mocked<GatewayRepository>;
    gatewayService = new GatewayService(gatewayRepository);
  });

  describe('createGateway', () => {
    it('should create a gateway and return created gateway', async () => {
      const req = CREATE_GATEWAY_DATA as CreateGatewayDto;

      const createdGateway = { id: GATEWAY_ID, ...req, status: STATUSES.ACTIVE };
      (gatewayRepository.createGateway as jest.Mock).mockResolvedValue(createdGateway);

      const result = await gatewayService.createGateway(req);

      expect(gatewayRepository.createGateway).toHaveBeenCalledWith({ ...req });
      expect(result).toEqual(createdGateway);
    });
  });

  describe('getGateways', () => {
    it('should return a list of gateways', async () => {
      const gateways = GET_GATEWAYS_RESPONSE;
      (gatewayRepository.find as jest.Mock).mockResolvedValue(gateways);

      const result = await gatewayService.getClientGateways(USER as unknown as IUserDocument);

      expect(gatewayRepository.find).toHaveBeenCalledWith({
        status: STATUSES.ACTIVE,
        clientId: USER.clientId as unknown as string,
      });
      expect(result).toEqual(gateways);
    });
  });

  describe('getGatewayById', () => {
    it('should return a gateway by ID', async () => {
      const gatewayId = GATEWAY_ID as string;

      const gateway = GET_GATEWAY_DETAILS_RESP;
      (gatewayRepository.findById as jest.Mock).mockResolvedValue(gateway);

      const result = await gatewayService.getGatewayById(gatewayId);

      expect(gatewayRepository.findById).toHaveBeenCalledWith(GATEWAY_ID);
      expect(result).toEqual(gateway);
    });

    it('should return null if gateway not found', async () => {
      const gatewayId = GATEWAY_ID as string;

      (gatewayRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await gatewayService.getGatewayById(gatewayId);

      expect(gatewayRepository.findById).toHaveBeenCalledWith(GATEWAY_ID);
      expect(result).toBeNull();
    });
  });

  describe('updateGateway', () => {
    it('should update a gateway and return updated gateway', async () => {
      const gatewayId = GATEWAY_ID;
      const reqData = UPDATE_GATEWAY_DATA as UpdateGatewayDto;

      const updatedGateway = { id: gatewayId, ...reqData };
      (gatewayRepository.updateGateway as jest.Mock).mockResolvedValue(updatedGateway);

      const result = await gatewayService.updateGateway(gatewayId, reqData);

      expect(gatewayRepository.updateGateway).toHaveBeenCalledWith(GATEWAY_ID, reqData);
      expect(result).toEqual(updatedGateway);
    });

    it('should return null if gateway not found', async () => {
      const gatewayId = GATEWAY_ID as string;
      const reqData = UPDATE_GATEWAY_DATA as UpdateGatewayDto;

      (gatewayRepository.updateGateway as jest.Mock).mockResolvedValue(null);

      const result = await gatewayService.updateGateway(gatewayId, reqData);

      expect(gatewayRepository.updateGateway).toHaveBeenCalledWith(GATEWAY_ID, reqData);
      expect(result).toBeNull();
    });
  });

  describe('deleteGateway', () => {
    it('should delete a gateway and return success', async () => {
      const gatewayId = GATEWAY_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateGatewayDto;
      (gatewayRepository.updateGateway as jest.Mock).mockResolvedValue({ id: gatewayId });

      const result = await gatewayService.deleteGateway(gatewayId);

      expect(gatewayRepository.updateGateway).toHaveBeenCalledWith(gatewayId, reqData);
      expect(result).toEqual({ id: gatewayId });
    });

    it('should return null if gateway not found', async () => {
      const gatewayId = GATEWAY_ID as string;
      const reqData = { status: STATUSES.INACTIVE } as UpdateGatewayDto;
      (gatewayRepository.updateGateway as jest.Mock).mockResolvedValue(null);

      const result = await gatewayService.deleteGateway(gatewayId);

      expect(gatewayRepository.updateGateway).toHaveBeenCalledWith(gatewayId, reqData);
      expect(result).toBeNull();
    });
  });
});
