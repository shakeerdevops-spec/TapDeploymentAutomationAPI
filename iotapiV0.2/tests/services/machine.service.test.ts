import {
  CREATE_MACHINE_DATA,
  GET_MACHINE_DETAILS_RESP,
  GET_MACHINE_RESPONSE,
  MACHINE_ID,
  UPDATE_MACHINE_DATA,
} from '../mock/machine.mock';
import { CreateMachineDto, UpdateMachineDto } from '../../src/validators/machine.validator';

import { IMachineDocument } from '../../src/models/machine.model';
import MachineRepository from '../../src/repositories/machine.repository';
import MachineService from '../../src/services/machine.service';
import { STATUSES } from '../../src/constants';

jest.mock('../../src/repositories/machine.repository.ts');

describe('MachineService', () => {
  let machineRepository: jest.Mocked<MachineRepository>;
  let machineService: MachineService;

  beforeEach(() => {
    machineRepository = new MachineRepository() as jest.Mocked<MachineRepository>;
    machineService = new MachineService(machineRepository);
  });
  describe('createMachine', () => {
    it('should create a machine successfully', async () => {
      const machine = CREATE_MACHINE_DATA;
      const createMachine = {
        id: MACHINE_ID,
        ...machine,
      } as Partial<IMachineDocument>;

      (machineRepository.create as jest.Mock).mockResolvedValue(createMachine);

      const result = await machineService.createMachine(machine);

      expect(machineRepository.create).toHaveBeenCalledWith(machine);
      expect(result).toEqual(createMachine);
    });

    it('should throw an error if creation fails', async () => {
      const machine: CreateMachineDto = {
        name: 'IOT',
      };

      (machineRepository.create as jest.Mock).mockRejectedValue(new Error('Failed to create machine'));

      await expect(machineService.createMachine(machine)).rejects.toThrow('Failed to create machine');
    });
  });

  describe('getMachine', () => {
    it('should return a list of machines', async () => {
      const machine = GET_MACHINE_RESPONSE;

      (machineRepository.find as jest.Mock).mockResolvedValue(machine);

      const result = await machineService.getMachine();

      expect(machineRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
      expect(result).toEqual(machine);
    });
  });

  describe('getMachineById', () => {
    it('should return a machine by ID', async () => {
      const machineId = MACHINE_ID as string;
      const machine = GET_MACHINE_DETAILS_RESP as Partial<IMachineDocument>;
      (machineRepository.findById as jest.Mock).mockResolvedValue(machine as IMachineDocument);

      const result = await machineService.getMachineById(machineId);

      expect(machineRepository.findById).toHaveBeenCalledWith(machineId);
      expect(result).toEqual(machine);
    });

    it('should return null if machine  not found', async () => {
      const machineId = MACHINE_ID as string;
      (machineRepository.findById as jest.Mock).mockResolvedValue(null);
      const result = await machineService.getMachineById(machineId);
      expect(machineRepository.findById).toHaveBeenCalledWith(machineId);
      expect(result).toBeNull();
    });
  });

  describe('updateMachine', () => {
    it('should update a communication machine successfully', async () => {
      const machineId = MACHINE_ID as string;
      const machine = UPDATE_MACHINE_DATA as UpdateMachineDto;
      const updatedMachine = {
        id: machineId,
        ...machine,
      } as Partial<IMachineDocument>;

      (machineRepository.findByIdAndUpdate as jest.Mock).mockResolvedValue(updatedMachine as IMachineDocument);

      const result = await machineService.updateMachine(machineId, machine);

      expect(machineRepository.findByIdAndUpdate).toHaveBeenCalledWith(machineId, machine);
      expect(result).toEqual(updatedMachine);
    });

    it('should return null if update fails', async () => {
      const machineId = MACHINE_ID as string;
      const machine = UPDATE_MACHINE_DATA as UpdateMachineDto;

      (machineRepository.findByIdAndUpdate as jest.Mock).mockResolvedValue(null);

      const result = await machineService.updateMachine(machineId, machine);

      expect(machineRepository.findByIdAndUpdate).toHaveBeenCalledWith(machineId, machine);
      expect(result).toBeNull();
    });
  });

  describe('deleteMachine', () => {
    it('should delete a machine successfully', async () => {
      const machineId = MACHINE_ID as string;
      const machine = { status: STATUSES.INACTIVE } as UpdateMachineDto;
      (machineRepository.findByIdAndUpdate as jest.Mock).mockResolvedValue({
        id: machineId,
      } as Partial<IMachineDocument>);

      const result = await machineService.deleteMachine(machineId);

      expect(machineRepository.findByIdAndUpdate).toHaveBeenCalledWith(machineId, machine);
      expect(result).toEqual({ id: machineId });
    });

    it('should return null if delete fails', async () => {
      const machineId = MACHINE_ID as string;
      const machine = { status: STATUSES.INACTIVE } as UpdateMachineDto;
      (machineRepository.findByIdAndUpdate as jest.Mock).mockResolvedValue(null);

      const result = await machineService.deleteMachine(machineId);

      expect(machineRepository.findByIdAndUpdate).toHaveBeenCalledWith(machineId, machine);
      expect(result).toBeNull();
    });
  });
});
