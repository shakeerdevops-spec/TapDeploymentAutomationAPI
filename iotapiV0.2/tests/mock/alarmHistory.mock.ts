import { STATUSES } from '../../src/constants';

const CREATE_ALARM_HISTORY_DATA = {
  tagAddress: 2,
  value: 80,
  description: 'high',
};

const CREATE_ALARM_HISTORY_REQ = {
  body: CREATE_ALARM_HISTORY_DATA,
};

const GET_ALARM_HISTORY_RESPONSE = [
  {
    id: '1',
    tagAddress: 2,
    value: 80,
    description: 'high',
  },
];

const GET_ALARM_HISTORY_DETAILS_REQ = {
  params: { id: '1' },
};

const GET_ALARM_HISTORY_DETAILS_RESP = { id: '1', status: STATUSES.ACTIVE };

const ALARM_HISTORY_ID = '1';

const GET_ALARM_HISTORY_QUERY = {
  startDate: '2024-01-01', // example date
  endDate: '2024-01-31', // example date
  startTime: '08:00', // example time
  endTime: '18:00', // example time
  tagAddress: 2, // example tag address
  valueRange: '0-100', // example value range
  highLowFilter: 'high',
  sortBy: 'timestamp', // example sorting field
  sortOrder: 'asc', // example sorting order
  limit: 10, // example limit
  page: 1, // example page
};
const AGGREGATION_PIPELINE = [
  {
    $match: {
      createdAt: {
        $gte: new Date('2024-01-01T08:00:00.000Z'), // Match start date
        $lte: new Date('2024-01-31T18:00:59.000Z'), // Match end date
      },
    },
  },
  {
    $match: { tagAddress: 2 },
  },
  {
    $match: {
      description: { $regex: 'High', $options: 'i' },
    },
  },

  {
    $sort: { tagAddress: 2, createdAt: -1 },
  },

  {
    $group: {
      _id: '$tagAddress',
      entries: {
        $push: {
          value: '$value',
          createdAt: '$createdAt',
          description: '$description',
        },
      },
    },
  },
  {
    $project: {
      tagAddress: '$_id',
      periods: {
        $reduce: {
          input: '$entries',
          initialValue: {
            lastValue: null,
            startTime: null,
            description: null,
            list: [],
          },
          in: {
            $cond: {
              if: { $eq: ['$$this.value', '$$value.lastValue'] },
              then: {
                lastValue: '$$this.value',
                startTime: '$$value.startTime',
                description: '$$value.description',
                list: '$$value.list',
              },
              else: {
                lastValue: '$$this.value',
                startTime: '$$this.createdAt',
                description: '$$this.description',
                list: {
                  $concatArrays: [
                    '$$value.list',
                    [
                      {
                        value: '$$value.lastValue',
                        startTime: '$$value.startTime',
                        endTime: '$$this.createdAt',
                        description: '$$value.description',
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
  },
  {
    $unwind: '$periods.list',
  },
  {
    $addFields: {
      durationInSeconds: {
        $dateDiff: {
          startDate: '$periods.list.startTime',
          endDate: '$periods.list.endTime',
          unit: 'second',
        },
      },
    },
  },
  // Format the duration
  {
    $addFields: {
      durationFormatted: {
        $function: {
          body: `function(seconds) {
            const hours = Math.floor(seconds / 3600);
            const minutes = Math.floor((seconds % 3600) / 60);
            const remainingSeconds = seconds % 60;
            return (hours < 10 ? '0' : '') + hours + ':' +
                   (minutes < 10 ? '0' : '') + minutes + ':' +
                   (remainingSeconds < 10 ? '0' : '') + remainingSeconds;
          }`,
          args: ['$durationInSeconds'],
          lang: 'js',
        },
      },
    },
  },
  // Project the final result
  {
    $project: {
      tagAddress: 2,
      value: '$periods.list.value',
      description: '$periods.list.description',
      startDate: {
        $dateToString: { format: '%Y-%m-%d %H:%M:%S', date: '$periods.list.endTime', timezone: 'UTC' },
      },
      endDate: {
        $dateToString: { format: '%Y-%m-%d %H:%M:%S', date: '$periods.list.startTime', timezone: 'UTC' },
      },
      durationFormatted: 1,
      _id: 0,
    },
  },
  // Pagination logic (skip and limit)
  { $skip: 5 }, // (page 2 - 1) * limit 5 = skip 5 records
  { $limit: 10 },
];

export {
  ALARM_HISTORY_ID,
  CREATE_ALARM_HISTORY_DATA,
  CREATE_ALARM_HISTORY_REQ,
  GET_ALARM_HISTORY_DETAILS_REQ,
  GET_ALARM_HISTORY_DETAILS_RESP,
  GET_ALARM_HISTORY_QUERY,
  GET_ALARM_HISTORY_RESPONSE,
  AGGREGATION_PIPELINE,
};
