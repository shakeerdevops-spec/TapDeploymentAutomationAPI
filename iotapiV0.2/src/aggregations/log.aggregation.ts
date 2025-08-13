import { PipelineStage, Types } from 'mongoose';

import DateFormatter from '@src/common/DateFormatter';
import { GetLogsDto } from '@src/validators';

const getLogsAggregation = (data: GetLogsDto): PipelineStage[] => {
  const {
    module,
    startDate,
    endDate,
    startTime = '00:00:00',
    endTime = '23:59:59',
    page = '1',
    limit = '10',
    clientId,
  } = data;
  const aggregation: PipelineStage[] = [];
  const filter: PipelineStage = {
    $match: {
      createdAt: {
        $gte: DateFormatter.convertIstToUTC(startDate, startTime),
        $lte: DateFormatter.convertIstToUTC(endDate, endTime),
      },
    },
  };
  if (module) {
    filter.$match = { ...filter.$match, module, clientId: clientId };
  }

  if (clientId) {
    filter.$match = { ...filter.$match, clientId: clientId };
  }

  aggregation.push(
    filter,
    {
      $sort: {
        createdAt: -1,
      },
    },
    {
      $group: {
        _id: null,
        data: {
          $push: '$$ROOT',
        },
        totalRecords: {
          $sum: 1,
        },
      },
    },
    {
      $unwind: {
        path: '$data',
        includeArrayIndex: 'data.serial',
      },
    },
    {
      $project: {
        id: '$data._id',
        _id: 0,
        action: {
          $concat: ['$data.module', ' ', '$data.action'],
        },
        description: '$data.description',
        date: {
          $dateToString: {
            format: '%d-%m-%Y %H:%M:%S',
            date: {
              $add: ['$data.createdAt', 19800000],
            },
          },
        },
        totalRecords: 1,
        serial: {
          $add: ['$data.serial', 1],
        },
      },
    },
  );

  aggregation.push({ $skip: (parseInt(page) - 1) * parseInt(limit) });
  aggregation.push({ $limit: parseInt(limit) });

  return aggregation;
};

export const getUserRecentPasswordChangedLog = (action: string, actionBy: string): PipelineStage[] => {
  const aggregation: PipelineStage[] = [];
  aggregation.push(
    {
      $match: {
        action,
        actionBy: new Types.ObjectId(actionBy),
      },
    },
    {
      $sort: {
        createdAt: -1,
      },
    },
    {
      $limit: 1,
    },
  );
  return aggregation;
};

export default getLogsAggregation;
