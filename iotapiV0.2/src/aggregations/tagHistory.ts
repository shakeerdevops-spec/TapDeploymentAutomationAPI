import { GetReportsDataDto, GetTagsChartDataDto } from '@src/validators';

import DateFormatter from '@src/common/DateFormatter';
import { PipelineStage } from 'mongoose';
import { YEAR_QUARTERS } from '@src/constants';

const addresses = [40001, 40002, 40003, 40004];
const getDateField = (year: number | undefined, isQuarter: boolean | undefined) => {
  if (year) {
    return { $dateToString: { format: '%m-%Y', date: '$createdAt' } };
  } else if (isQuarter) {
    return {
      $cond: [
        { $lte: [{ $month: '$createdAt' }, 3] },
        'Quarter-1',
        {
          $cond: [
            { $lte: [{ $month: '$createdAt' }, 6] },
            'Quarter-2',
            {
              $cond: [{ $lte: [{ $month: '$createdAt' }, 9] }, 'Quarter-3', 'Quarter-4'],
            },
          ],
        },
      ],
    };
  } else {
    return { $dateToString: { format: '%d-%m-%Y', date: '$createdAt' } };
  }
};

export const getTagsChartDataAggregation = (data: GetTagsChartDataDto): PipelineStage[] => {
  let { startDate = '', endDate = '', addresses, year, isQuarter } = data;
  let dateArray: string[] = [];
  if (year) {
    startDate = DateFormatter.getYearStartAndEndDates(year).startDate;
    endDate = DateFormatter.getYearStartAndEndDates(year).endDate;
    dateArray = DateFormatter.getMonthsOfYear(year);
  } else if (isQuarter) {
    const year = DateFormatter.getCurrentYear();
    startDate = DateFormatter.getYearStartAndEndDates(year).startDate;
    endDate = DateFormatter.getYearStartAndEndDates(year).endDate;
    dateArray = YEAR_QUARTERS;
  } else if (startDate && endDate) {
    dateArray = DateFormatter.getDateRange(startDate, endDate);
  }

  const dateField = 'type';

  const aggregation: PipelineStage[] = [
    {
      $match: {
        createdAt: {
          $gte: DateFormatter.convertIstToUTC(startDate, '00:00'),
          $lte: DateFormatter.convertIstToUTC(endDate, '23:59'),
        },
        address: {
          $in: addresses,
        },
        tagName: { $exists: true },
      },
    },
    {
      $project: {
        address: '$tagName',
        value: 1,
        [dateField]: getDateField(year, isQuarter),
      },
    },
    {
      $group: {
        _id: { [dateField]: `$${dateField}`, address: '$address' },
        averageValue: { $avg: '$value' },
      },
    },
    {
      $group: {
        _id: '$_id.address',
        data: {
          $push: {
            [dateField]: `$_id.${dateField}`,
            average: '$averageValue',
            address: '$address',
          },
        },
      },
    },
    {
      $project: {
        address: '$_id',
        data: 1,
        _id: 0,
      },
    },
    {
      $sort: {
        address: 1,
      }, // Sort by day if needed
    },
    {
      $addFields: {
        data: {
          $map: {
            input: dateArray,
            as: 'date',
            in: {
              [dateField]: '$$date',
              average: {
                $round: [
                  {
                    $let: {
                      vars: {
                        found: {
                          $filter: {
                            input: '$data',
                            as: 'entry',
                            cond: { $eq: [`$$entry.${dateField}`, '$$date'] },
                          },
                        },
                      },
                      in: {
                        $ifNull: [{ $arrayElemAt: ['$$found.average', 0] }, 0],
                      },
                    },
                  },
                  2,
                ],
              },
              address: '$address',
            },
          },
        },
      },
    },
    {
      $unset: 'address',
    },
    {
      $unwind: '$data',
    },
    {
      $project: {
        [dateField]: `$data.${dateField}`,
        average: '$data.average',
        address: '$data.address',
      },
    },
  ];
  return aggregation;
};

export const getReportsDataAggregation = (data: GetReportsDataDto, isFindingTotalRecords: boolean) => {
  const { startDate, endDate, startTime = '00:00:00', endTime = '23:59:59', start = 0, limit = 10 } = data;

  const aggregation: PipelineStage[] = [
    {
      $match: {
        createdAt: {
          $gte: DateFormatter.convertIstToUTC(startDate, startTime),
          $lte: DateFormatter.convertIstToUTC(endDate, endTime),
        },
        address: {
          $in: addresses,
        },
      },
    },
    {
      $group: {
        _id: '$createdAt',
        data: {
          $push: {
            name: '$tagName',
            value: '$value',
          },
        },
      },
    },
  ];

  if (!isFindingTotalRecords) {
    aggregation.push({
      $sort: {
        _id: -1,
      },
    });
    aggregation.push(
      ...[
        {
          $project: {
            data: {
              $arrayToObject: {
                $map: {
                  input: '$data',
                  as: 'el',
                  in: {
                    k: '$$el.name',
                    v: '$$el.value',
                  },
                },
              },
            },
            date: {
              $add: ['$_id', 19800000], // Adding 5 hours 30 minutes in milliseconds
            },
            _id: 0,
          },
        },
        {
          $unwind: '$data',
        },
        {
          $replaceRoot: {
            newRoot: {
              $mergeObjects: [
                {
                  date: {
                    $dateToString: {
                      format: '%d-%m-%Y %H:%M:%S',
                      date: '$date',
                    },
                  },
                },
                '$data',
              ],
            },
          },
        },
      ],
    );
    if (start >= 0) aggregation.push({ $skip: start });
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

export const getReportsSummaryAggregation = (data: GetReportsDataDto) => {
  const { startDate, endDate, startTime = '00:00', endTime = '23:59' } = data;
  const aggregation = [
    {
      $match: {
        createdAt: {
          $gte: DateFormatter.convertIstToUTC(startDate, startTime),
          $lte: DateFormatter.convertIstToUTC(endDate, endTime),
        },
        address: {
          $in: addresses,
        },
      },
    },
    {
      $group: {
        _id: '$address',
        min: {
          $min: '$value',
        },
        max: {
          $max: '$value',
        },
        average: {
          $avg: '$value',
        },
        name: {
          $push: '$tagName',
        },
      },
    },
    {
      $project: {
        name: {
          $arrayElemAt: ['$name', 0],
        },
        max: 1,
        min: 1,
        average: { $round: ['$average', 2] },
        _id: 0,
      },
    },
  ];

  return aggregation;
};
