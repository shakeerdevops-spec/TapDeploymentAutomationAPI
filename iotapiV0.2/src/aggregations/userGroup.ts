import mongoose, { PipelineStage } from 'mongoose';

export const getGroupWithUserDetailsAggregation = (groupId: string): PipelineStage[] => {
  const pipeline: PipelineStage[] = [
    {
      $match: {
        _id: new mongoose.Types.ObjectId(groupId),
      },
    },
    {
      $lookup: {
        from: 'users',
        localField: 'users',
        foreignField: '_id',
        pipeline: [
          {
            $lookup: {
              from: 'roles',
              localField: 'roleId',
              foreignField: '_id',
              pipeline: [
                {
                  $project: {
                    name: 1,
                  },
                },
              ],
              as: 'role',
            },
          },
          {
            $project: {
              _id: 0,
              id: '$_id',
              userId: 1,
              fullName: 1,
              mobileNumber: 1,
              whatsappNumber: 1,
              email: 1,
              role: {
                $arrayElemAt: ['$role', 0],
              },
            },
          },
          {
            $addFields: {
              role: '$role.name',
            },
          },
        ],
        as: 'groupMembersDetails',
      },
    },
    {
      $project: {
        _id: 0,
        id: '$_id',
        name: 1,
        groupMembersDetails: 1,
        status: 1,
      },
    },
  ];
  return pipeline;
};

export const getGroupsWithMemberCountAggregation = (query: any): PipelineStage[] => {
  const pipeline: PipelineStage[] = [
    {
      $match: query,
    },
    {
      $project: {
        _id: 0,
        id: '$_id',
        status: 1,
        name: 1,
        members: {
          $size: { $ifNull: ['$users', []] },
        },
      },
    },
  ];

  return pipeline;
};
