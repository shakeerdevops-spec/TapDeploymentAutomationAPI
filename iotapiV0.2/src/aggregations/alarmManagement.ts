import { GetAlarmRecipientsDto } from '../../src/validators';
import { PipelineStage } from 'mongoose';
import { STATUSES } from '@src/constants';

export const getAlarmRecipientsAggregation = (_req: GetAlarmRecipientsDto): PipelineStage[] => {
  const condition = [
    {
      $match: {
        status: STATUSES.ACTIVE,
      },
    },
    {
      $group: {
        _id: '$notificationTypeId',
        data: {
          $push: '$value',
        },
      },
    },
    {
      $lookup: {
        from: 'notificationtypes',
        localField: '_id',
        foreignField: '_id',
        as: 'result',
      },
    },
    {
      $unwind: {
        path: '$result',
      },
    },
    {
      $project: {
        notificationTypeId: '$_id',
        data: 1,
        _id: 0,
        notificationTypeName: '$result.notificationType',
      },
    },
  ];

  return condition;
};

export const getAlarmRecipientsWithIdsAggregation = () => {
  const aggregation = [
    {
      $match: {
        status: 'active',
      },
    },
    {
      $group: {
        _id: '$notificationTypeId',
        data: {
          $push: {
            value: '$value',
            id: '$_id',
          },
        },
      },
    },
    {
      $project: {
        notificationTypeId: '$_id',
        data: 1,
        _id: 0,
      },
    },
  ];

  return aggregation;
};
