import { CreateOtpDto, GetOtpDto, UpdateOtpDto } from '@src/validators';

import { IOtpDocument } from '@src/models/otp.model';
import Logger from '@src/common/logger/logger';
import { Otp } from '@src/models';
import { PipelineStage } from 'mongoose';

class OtpRepository {
  public async create(data: CreateOtpDto): Promise<IOtpDocument> {
    Logger.info('Otp - repository - create');
    return Otp.create(data);
  }

  public async find(query: GetOtpDto): Promise<IOtpDocument[]> {
    Logger.info('Otp - repository - find');
    return Otp.find(query).exec();
  }

  public async findById(id: string): Promise<IOtpDocument | null> {
    Logger.info('Otp - repository - findById');
    return Otp.findById(id).exec();
  }

  public async update(id: string, data: UpdateOtpDto): Promise<IOtpDocument | null> {
    Logger.info('Otp - repository - update');
    return Otp.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  public async delete(id: string): Promise<IOtpDocument | null> {
    Logger.info('Otp - repository - delete');
    return Otp.findByIdAndDelete(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IOtpDocument[]> {
    Logger.info('Otp - repository - aggregate');
    return Otp.aggregate(pipeline).exec();
  }
}
export default OtpRepository;
