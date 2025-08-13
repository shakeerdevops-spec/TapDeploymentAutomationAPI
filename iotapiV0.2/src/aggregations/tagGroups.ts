import mongoose, { PipelineStage } from 'mongoose';

export const getTagGroupWithTagDetailsAggregation = (tagGroupId: string): PipelineStage[] => {
  const pipeline: PipelineStage[] = [
    {
      $match: {
        _id: new mongoose.Types.ObjectId(tagGroupId),
      },
    },
    {
      $lookup: {
        from: 'tags',
        localField: 'tags',
        foreignField: '_id',
        pipeline: [
          {
            $lookup: {
              from: 'devices',
              localField: 'deviceId',
              foreignField: '_id',
              as: 'deviceDetails',
            },
          },
          {
            $lookup: {
              from: 'tagdatatypes',
              localField: 'dataTypeId',
              foreignField: '_id',
              as: 'dataTypeDetails',
            },
          },
          {
            $lookup: {
              from: 'machines',
              localField: 'machineId',
              foreignField: '_id',
              as: 'machineDetails',
            },
          },
          {
            $project: {
              _id: 0,
              id: '$_id',
              name: 1,
              address: '$tagAddress',
              device: { $arrayElemAt: ['$deviceDetails.deviceName', 0] },
              highValue: 1,
              lowValue: 1,
              dataType: { $arrayElemAt: ['$dataTypeDetails.name', 0] },
              tagType: 1,
              machine: { $arrayElemAt: ['$machineDetails.name', 0] },
            },
          },
        ],
        as: 'tagsDetails',
      },
    },
    {
      $project: {
        _id: 0,
        id: '$_id',
        name: 1,
        status: 1,
        tags: '$tagsDetails',
      },
    },
  ];
  return pipeline;
};

export const getTagGroupsWithTagsCountAggregation = (query: any): PipelineStage[] => {
  const pipeline: PipelineStage[] = [
    {
      $match: query,
    },
    {
      $addFields: {
        tags: { $ifNull: ['$tags', []] },
      },
    },
    {
      $project: {
        _id: 0,
        id: '$_id',
        status: 1,
        name: 1,
        tagsCount: { $size: '$tags' },
      },
    },
  ];

  return pipeline;
};
