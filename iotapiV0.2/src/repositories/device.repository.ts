import { CreateDeviceDto, GetDevicesDto, UpdateDeviceDto } from '@src/validators';

import { Device } from '@src/models';
import { IDeviceDocument } from '@src/models/device.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';

class DeviceRepository {
  public async create(data: CreateDeviceDto): Promise<IDeviceDocument> {
    Logger.info('Device - repository - create');
    return Device.create(data);
  }

  public async find(query: GetDevicesDto): Promise<IDeviceDocument[]> {
    Logger.info('Device - repository - find');
    return Device.find(query).exec();
  }

  public async findById(id: string): Promise<IDeviceDocument | null> {
    Logger.info('Device - repository - findById');
    return Device.findById(id).exec();
  }

  public async update(id: string, data: UpdateDeviceDto): Promise<IDeviceDocument | null> {
    Logger.info('Device - repository - update');
    return Device.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  public async delete(id: string): Promise<IDeviceDocument | null> {
    Logger.info('Device - repository - delete');
    return Device.findByIdAndDelete(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IDeviceDocument[]> {
    Logger.info('Device - repository - aggregate');
    return Device.aggregate(pipeline).exec();
  }
}

export default DeviceRepository;
