import { GetConnectionManagementsDto } from '@src/validators';
import { PipelineStage } from 'mongoose';
import { Types } from 'mongoose';

const getActiveClientIdsFromConnectionsAggregation = (): PipelineStage[] => {
  const aggregation: PipelineStage[] = [
    {
      $match: {
        status: 'active',
      },
    },
    {
      $group: {
        _id: '$gatewayId',
      },
    },
    {
      $lookup: {
        from: 'gateways',
        localField: '_id',
        foreignField: '_id',
        pipeline: [
          {
            $match: {
              status: 'active',
            },
          },
          {
            $project: {
              clientId: 1,
            },
          },
        ],
        as: 'gateways',
      },
    },
    {
      $unwind: '$gateways',
    },
    {
      $project: {
        _id: 0,
        clientId: '$gateways.clientId',
      },
    },
    {
      $group: {
        _id: '$clientId',
      },
    },
  ];

  return aggregation;
};

const getConnectionsAggregation = (data: GetConnectionManagementsDto): PipelineStage[] => {
  const { gatewayId, deviceId } = data;
  const filter: { gatewayId?: Types.ObjectId; deviceId?: Types.ObjectId; status?: string } = {};

  if (gatewayId) {
    filter.gatewayId = new Types.ObjectId(gatewayId);
  }
  if (deviceId) {
    filter.deviceId = new Types.ObjectId(deviceId);
  }
  const aggregation: PipelineStage[] = [
    {
      $match: filter,
    },
    {
      $lookup: {
        from: 'communicationprotocols',
        localField: 'communicationProtocolId',
        foreignField: '_id',
        as: 'communicationProtocolDetails',
      },
    },
    {
      $unwind: '$communicationProtocolDetails',
    },
    {
      $lookup: {
        from: 'devices',
        localField: 'deviceId',
        foreignField: '_id',
        as: 'deviceDetails',
      },
    },
    {
      $unwind: '$deviceDetails',
    },
    {
      $project: {
        deviceName: '$deviceDetails.name',
        protocolName: '$communicationProtocolDetails.name',
        deviceId: 1,
        gatewayId: 1,
        communicationProtocolId: 1,
        _id: 0,
        id: '$_id',
        isConnected: 1,
      },
    },
  ];

  return aggregation;
};

export { getActiveClientIdsFromConnectionsAggregation, getConnectionsAggregation };
