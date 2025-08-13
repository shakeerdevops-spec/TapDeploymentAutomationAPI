import { CreateLogDto, GetLogsDto } from '@src/validators';

import { ILogDocument } from '@src/models/log.model';
import { Log } from '@src/models';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';

class LogRepository {
  public async create(data: CreateLogDto): Promise<ILogDocument> {
    Logger.info('Log - repository - create');
    return Log.create(data);
  }

  public async find(query: GetLogsDto): Promise<ILogDocument[]> {
    Logger.info('Log - repository - find');
    return Log.find(query).exec();
  }

  public async findById(id: string): Promise<ILogDocument | null> {
    Logger.info('Log - repository - findById');
    return Log.findById(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<ILogDocument[]> {
    Logger.info('Log - repository - aggregate');
    return Log.aggregate(pipeline).exec();
  }
}

export default LogRepository;
