import { CreateLogDto, GetLogsDto } from '@src/validators';

import { ILog } from '@src/interfaces';
import { IUserDocument } from '@src/models/user.model';
import { LogRepository } from '@src/repositories';
import Logger from '@src/common/logger/logger';
import { Request } from 'express';
import getLogsAggregation from '@src/aggregations/log.aggregation';

class LogService {
  private logRepository: LogRepository;

  constructor(logRepository: LogRepository = new LogRepository()) {
    this.logRepository = logRepository;
  }

  public async createLog(logData: CreateLogDto): Promise<ILog> {
    Logger.info('Log - service - create');
    return this.logRepository.create(logData);
  }

  public async getLogs(req: Request): Promise<ILog[]> {
    Logger.info('Log - service - getLogs');
    const reqQuery = req.query as unknown as GetLogsDto;
    const { clientId } = req.user as unknown as IUserDocument;

    if (clientId) {
      reqQuery.clientId = clientId as unknown as string;
    }

    const aggregation = getLogsAggregation(reqQuery);
    return this.logRepository.aggregate(aggregation);
  }

  public async getLogById(logId: string): Promise<ILog | null> {
    Logger.info('Log - service - getBy');
    return this.logRepository.findById(logId);
  }
}

export default LogService;
