import DateFormatter from '@src/common/DateFormatter';
import { GetAlarmHistorysDto } from '@src/validators';
import { PipelineStage } from 'mongoose';

export const getAlarmHistoryAggregation = (
  body: GetAlarmHistorysDto,
  isFindingTotalRecords: boolean,
): PipelineStage[] => {
  const {
    startDate,
    endDate,
    startTime = '00:00',
    endTime = '23:59',
    tagAddress,
    highLowFilter,
    page = 0,
    limit = 10,
  } = body;

  const aggregation: PipelineStage[] = [];

  if (startDate && endDate) {
    const startDateTime = DateFormatter.convertIstToUTC(startDate, startTime);
    const endDateTime = DateFormatter.convertIstToUTC(endDate, endTime);
    aggregation.push({
      $match: {
        createdAt: {
          $gte: startDateTime,
          $lte: endDateTime,
        },
        minimumValue: {
          $exists: true,
        },
      },
    });
  }

  if (tagAddress) {
    aggregation.push({
      $match: { tagAddress: tagAddress },
    });
  }

  if (highLowFilter) {
    aggregation.push({
      $match: {
        description: { $regex: highLowFilter === 'high' ? 'High' : 'Low', $options: 'i' },
      },
    });
  }

  aggregation.push({
    $sort: { createdAt: -1 },
  });

  aggregation.push({
    $group: {
      _id: '$tagAddress',
      entries: {
        $push: {
          value: '$value',
          createdAt: '$createdAt',
          description: '$description',
          minimumValue: '$minimumValue',
          maximumValue: '$maximumValue',
        },
      },
    },
  });

  aggregation.push({
    $project: {
      _id: 1,
      periods: {
        $reduce: {
          input: '$entries',
          initialValue: {
            lastDescription: {
              $arrayElemAt: ['$entries.description', 0],
            },
            startTime: {
              $arrayElemAt: ['$entries.createdAt', 0],
            },
            endTime: {
              $arrayElemAt: ['$entries.createdAt', 0],
            },
            description: {
              $arrayElemAt: ['$entries.description', 0],
            },
            list: [],
            minimumValue: {
              $arrayElemAt: ['$entries.minimumValue', 0],
            },
            maximumValue: {
              $arrayElemAt: ['$entries.maximumValue', 0],
            },
          },
          in: {
            $cond: {
              if: {
                $eq: ['$$this.description', '$$value.lastDescription'],
              },
              then: {
                lastDescription: '$$this.description',
                startTime: '$$value.startTime',
                endTime: '$$this.createdAt',
                description: '$$value.description',
                list: '$$value.list',
                minimumValue: '$$value.minimumValue',
                maximumValue: '$$value.maximumValue',
              },
              else: {
                lastDescription: '$$this.description',
                startTime: '$$this.createdAt',
                endTime: '$$this.createdAt',
                description: '$$this.description',
                minimumValue: '$$this.minimumValue',
                maximumValue: '$$this.maximumValue',
                list: {
                  $concatArrays: [
                    '$$value.list',
                    [
                      {
                        startTime: '$$value.startTime',
                        endTime: '$$value.endTime',
                        description: '$$value.description',
                        minimumValue: '$$value.minimumValue',
                        maximumValue: '$$value.maximumValue',
                      },
                    ],
                  ],
                },
              },
            },
          },
        },
      },
    },
  });

  aggregation.push({
    $unwind: '$periods.list',
  });

  if (!isFindingTotalRecords) {
    aggregation.push({
      $addFields: {
        durationInSeconds: {
          $abs: {
            $dateDiff: {
              startDate: '$periods.list.startTime',
              endDate: '$periods.list.endTime',
              unit: 'second',
            },
          },
        },
      },
    });

    aggregation.push({
      $addFields: {
        durationFormatted: {
          $function: {
            body: `
          function(durationInSeconds) {
            const hours = String(Math.floor(durationInSeconds / 3600)).padStart(2, '0');
            const minutes = String(Math.floor((durationInSeconds % 3600) / 60)).padStart(2, '0');
            const seconds = String(durationInSeconds % 60).padStart(2, '0');
            return hours + ':' + minutes + ':' + seconds;
          }
        `,
            args: ['$durationInSeconds'],
            lang: 'js',
          },
        },
        startDate: {
          $add: ['$periods.list.endTime', 19800000],
        },
        endDate: {
          $add: ['$periods.list.startTime', 19800000],
        },
      },
    });

    aggregation.push({
      $sort: { startDate: -1 },
    });

    aggregation.push({
      $project: {
        startDate: {
          $dateToString: { format: '%Y-%m-%d %H:%M:%S', date: '$startDate', timezone: 'UTC' },
        },
        endDate: {
          $dateToString: { format: '%Y-%m-%d %H:%M:%S', date: '$endDate', timezone: 'UTC' },
        },
        duration: '$durationFormatted',
        minimumValue: '$periods.list.minimumValue',
        maximumValue: '$periods.list.maximumValue',
        description: '$periods.list.description',
        _id: 0,
      },
    });

    if (page >= 0) aggregation.push({ $skip: page });
    if (limit > 0) aggregation.push({ $limit: limit });
  } else {
    aggregation.push({
      $project: {
        _id: 1,
      },
    });
  }

  return aggregation;
};
