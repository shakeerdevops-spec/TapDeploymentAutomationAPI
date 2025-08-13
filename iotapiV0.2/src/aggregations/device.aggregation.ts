import { GetDevicesDto } from '@src/validators';
import { PipelineStage } from 'mongoose';

const getDevicesAggregation = (query: GetDevicesDto): PipelineStage[] => {
  const { page = '1', limit = '10', search = '', ...filter } = query;

  const aggregation: PipelineStage[] = [
    {
      $match: {
        ...filter,
        $or: [{ name: { $regex: search, $options: 'i' } }, { ipAddress: { $regex: search, $options: 'i' } }],
      },
    },
    {
      $lookup: {
        from: 'connectionmanagements',
        localField: '_id',
        foreignField: 'deviceId',
        as: 'connectionDetails',
      },
    },
    {
      $unwind: '$connectionDetails',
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
        ipAddress: 1,
        isConnected: '$connectionDetails.isConnected',
        connectionId: '$connectionDetails._id',
      },
    },
  ];

  return aggregation;
};

export { getDevicesAggregation };
