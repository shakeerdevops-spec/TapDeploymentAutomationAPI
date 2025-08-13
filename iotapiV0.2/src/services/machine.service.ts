import { CreateMachineDto } from '@src/validators';
import { IMachine } from '@src/interfaces';
import Logger from '@src/common/logger/logger';
import { MachineRepository } from '@src/repositories';
import { STATUSES } from '@src/constants';

class MachineService {
  private machineRepository: MachineRepository;
  constructor(machineRepository: MachineRepository = new MachineRepository()) {
    this.machineRepository = machineRepository;
  }
  public async createMachine(data: CreateMachineDto): Promise<IMachine> {
    Logger.info('Machine - service - createMachine');
    return this.machineRepository.create(data);
  }

  public async getMachine(): Promise<IMachine[]> {
    Logger.info('Machine - service - getMachine');
    return this.machineRepository.find({ status: STATUSES.ACTIVE });
  }

  public async getMachineById(id: string): Promise<IMachine | null> {
    Logger.info('Machine - service - getMachineById');
    return this.machineRepository.findById(id);
  }

  public async updateMachine(id: string, updateData: Partial<IMachine>): Promise<IMachine | null> {
    Logger.info('Machine - service - updateMachine');
    return this.machineRepository.findByIdAndUpdate(id, updateData);
  }

  public async deleteMachine(id: string): Promise<IMachine | null> {
    Logger.info('Machine - service - deleteMachine');
    return this.machineRepository.findByIdAndUpdate(id, { status: STATUSES.INACTIVE });
  }
}

export default MachineService;
