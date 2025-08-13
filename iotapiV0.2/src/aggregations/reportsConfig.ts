import DateFormatter from '@src/common/DateFormatter';
import { GetReportsConfigDto } from '@src/validators';
import { ObjectId } from '@src/models';
import { PipelineStage } from 'mongoose';
import { STATUSES } from '@src/constants';

export const getReportsConfigAggregation = (query: GetReportsConfigDto): PipelineStage[] => {
  const {
    clientId,
    startDate,
    endDate,
    startTime = '00:00:00',
    endTime = '23:59:59',
    page = '1',
    limit = '10',
    status,
  } = query;

  const aggregation: PipelineStage[] = [];

  if (startDate && endDate) {
    const startDateTime = DateFormatter.convertIstToUTC(startDate, startTime);
    const endDateTime = DateFormatter.convertIstToUTC(endDate, endTime);

    aggregation.push({
      $match: {
        clientId: clientId,
        startTime: {
          $gte: startDateTime,
          $lte: endDateTime,
        },
      },
    });
  }

  // filtering active or history reports configs.
  if (status === STATUSES.ACTIVE) {
    aggregation.push({
      $match: {
        endTime: {
          $exists: false,
        },
      },
    });
  } else {
    aggregation.push({
      $match: {
        endTime: {
          $exists: true,
        },
      },
    });
  }

  aggregation.push(
    {
      $sort: {
        createdAt: -1,
      },
    },
    { $skip: (parseInt(page) - 1) * parseInt(limit) },
    { $limit: parseInt(limit) },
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
      $lookup: {
        from: 'tags',
        localField: 'data.tags',
        foreignField: '_id',
        as: 'result',
        pipeline: [
          {
            $project: {
              name: 1,
              _id: 0,
            },
          },
        ],
      },
    },
    {
      $project: {
        id: '$data._id',
        _id: 0,
        name: '$data.name',
        startTime: {
          $dateToString: {
            format: '%Y-%m-%d %H:%M:%S',
            date: {
              $add: ['$data.startTime', 19800000], // Adding 5 hours 30 minutes in milliseconds
            },
          },
        },
        endTime: {
          $dateToString: {
            format: '%Y-%m-%d %H:%M:%S',
            date: {
              $add: ['$data.endTime', 19800000], // Adding 5 hours 30 minutes in milliseconds
            },
          },
        },
        interval: { $divide: ['$data.interval', 60] }, // converting seconds to minutes
        tags: {
          $substr: [
            {
              $reduce: {
                input: '$result',
                initialValue: '',
                in: {
                  $concat: ['$$value', ', ', '$$this.name'],
                },
              },
            },
            1,
            -1,
          ],
        },
        totalRecords: 1,
        serial: { $add: ['$data.serial', 1] },
      },
    },
  );

  console.log('🚀 ~ aggregation:', JSON.stringify(aggregation, null, 2));

  return aggregation;
};

export const getConfiguredTagsByConfigIdAggregation = (configId: string): PipelineStage[] => {
  const aggregation: PipelineStage[] = [
    {
      $match: {
        _id: new ObjectId(configId),
      },
    },
    {
      $lookup: {
        from: 'tags',
        localField: 'tags',
        foreignField: '_id',
        as: 'tags',
        pipeline: [
          {
            $project: {
              name: 1,
              id: '$_id',
              _id: 0,
            },
          },
        ],
      },
    },
    {
      $project: {
        tags: 1,
        _id: 0,
        startTime: {
          $dateToString: {
            format: '%Y-%m-%d %H:%M:%S',
            date: {
              $add: ['$startTime', 19800000], // Adding 5 hours 30 minutes in milliseconds
            },
          },
        },
        endTime: {
          $dateToString: {
            format: '%Y-%m-%d %H:%M:%S',
            date: {
              $add: ['$endTime', 19800000], // Adding 5 hours 30 minutes in milliseconds
            },
          },
        },
        interval: 1,
      },
    },
  ];

  return aggregation;
};
