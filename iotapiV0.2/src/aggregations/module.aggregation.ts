import { GetModulesDto } from '@src/validators';
import { PipelineStage } from 'mongoose';
import { STATUSES } from '@src/constants';

const getModulesWithPermissionsAggregation = (): PipelineStage[] => {
  const aggregation: PipelineStage[] = [
    {
      $match: {
        status: 'active',
        isChild: false,
      },
    },
    {
      $lookup: {
        from: 'modules',
        localField: '_id',
        foreignField: 'parentModule',
        pipeline: [
          {
            $project: {
              _id: 0,
              id: '$_id',
              name: '$name',
              permissions: '$permissions',
              position: 1,
            },
          },
          {
            $sort: {
              position: 1,
            },
          },
          {
            $lookup: {
              from: 'permissions',
              localField: 'permissions',
              foreignField: '_id',
              pipeline: [
                {
                  $project: {
                    _id: 0,
                    id: '$_id',
                    name: '$name',
                  },
                },
                {
                  $addFields: {
                    selected: false,
                  },
                },
              ],
              as: 'permissions',
            },
          },
        ],
        as: 'subModules',
      },
    },
    {
      $lookup: {
        from: 'permissions',
        localField: 'permissions',
        foreignField: '_id',
        pipeline: [
          {
            $project: {
              _id: 0,
              id: '$_id',
              name: '$name',
            },
          },
          {
            $addFields: {
              selected: false,
            },
          },
        ],
        as: 'permissions',
      },
    },
    {
      $sort: {
        position: 1,
      },
    },
    {
      $project: {
        _id: 0,
        id: '$_id',
        name: 1,
        permissions: 1,
        subModules: 1,
      },
    },
  ];

  return aggregation;
};

const getModulesListAggregation = (data: GetModulesDto) => {
  const { status } = data;
  const aggregation: PipelineStage[] = [
    {
      $match: {
        status: status ? status : STATUSES.ACTIVE,
        isChild: false,
      },
    },
    {
      $lookup: {
        from: 'modules',
        localField: '_id',
        foreignField: 'parentModule',
        pipeline: [
          {
            $project: {
              _id: 0,
              id: '$_id',
              name: '$name',
              position: 1,
            },
          },
          {
            $sort: {
              position: 1,
            },
          },
        ],
        as: 'subModules',
      },
    },
    {
      $sort: {
        position: 1,
      },
    },
    {
      $project: {
        _id: 0,
        id: '$_id',
        name: 1,
        position: 1,
        subModules: 1,
      },
    },
  ];
  return aggregation;
};

export { getModulesWithPermissionsAggregation, getModulesListAggregation };
