import { PipelineStage, Types } from 'mongoose';

import { GetGatewaysDto } from '@src/validators';

const getGatewaysAggregation = (reqQuery: GetGatewaysDto): PipelineStage[] => {
  const { status, clientId, searchValue, sortBy, limit, ...rest } = reqQuery;

  const aggregation: PipelineStage[] = [
    {
      $match: {
        status,
        clientId: new Types.ObjectId(clientId),
        name: { $regex: `${searchValue || ''}`, $options: 'i' },
        ...rest,
      },
    },
    {
      $sort: {
        createdAt: -1,
      },
    },
    {
      $project: {
        _id: 0,
        id: '$_id',
        name: 1,
        status: 1,
        clientId: 1,
        gatewayKey: 1,
        isActive: 1,
        isConfigured: 1,
      },
    },
  ];

  return aggregation;
};

export { getGatewaysAggregation };
