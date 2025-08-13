import { CreateMachineDto, GetMachineDto, UpdateMachineDto } from '@src/validators';

import { IMachineDocument } from '@src/models/machine.model';
import Logger from '@src/common/logger/logger';
import { Machine } from '@src/models';
import { PipelineStage } from 'mongoose';

class MachineRepository {
  async create(data: CreateMachineDto): Promise<IMachineDocument> {
    Logger.info('Machine - repository - create');
    return Machine.create(data);
  }

  async find(query: GetMachineDto): Promise<IMachineDocument[]> {
    Logger.info('Machine - repository - find');
    return Machine.find(query).exec();
  }

  async findById(id: string): Promise<IMachineDocument | null> {
    Logger.info('Machine - repository - findById');
    return Machine.findById(id).exec();
  }

  async findByIdAndUpdate(id: string, data: UpdateMachineDto): Promise<IMachineDocument | null> {
    Logger.info('Machine - repository - findByIdAndUpdate');
    return Machine.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string): Promise<IMachineDocument | null> {
    Logger.info('Machine - repository - delete');
    return Machine.findByIdAndUpdate(id).exec();
  }

  async aggregate(pipeline: PipelineStage[]): Promise<IMachineDocument[]> {
    return Machine.aggregate(pipeline).exec();
  }
}

export default MachineRepository;
