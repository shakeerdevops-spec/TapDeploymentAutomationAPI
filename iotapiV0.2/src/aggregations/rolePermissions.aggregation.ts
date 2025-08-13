import mongoose, { PipelineStage } from 'mongoose';

const projectAllDetails = (roleId: string): PipelineStage[] => {
  return [
    {
      $match: {
        roleId: new mongoose.Types.ObjectId(roleId),
        $expr: {
          $gt: [{ $size: '$permissions' }, 0],
        },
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
              name: 1,
            },
          },
        ],
        as: 'permissions',
      },
    },
    {
      $lookup: {
        from: 'modules',
        localField: 'parentModule',
        foreignField: '_id',
        as: 'moduleDetails',
      },
    },
    {
      $unwind: '$moduleDetails',
    },
    {
      $addFields: {
        name: '$moduleDetails.name',
        activeIconUrl: '$moduleDetails.activeIconUrl',
        inActiveIconUrl: '$moduleDetails.inActiveIconUrl',
        path: '$moduleDetails.path',
        modulePermissions: '$permissions',
        position: '$moduleDetails.position',
      },
    },
    {
      $lookup: {
        from: 'modules',
        localField: 'moduleId',
        foreignField: '_id',
        let: {
          moduleId: '$moduleId',
          parentModule: '$parentModule',
          permissions: '$permissions',
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $ne: ['$$parentModule', '$$moduleId'],
              },
            },
          },
          {
            $project: {
              _id: 0,
              id: '$_id',
              name: 1,
              path: 1,
              position: 1,
              permissions: '$$permissions',
            },
          },
        ],
        as: 'subModules',
      },
    },
    {
      $addFields: {
        subModules: {
          $arrayElemAt: ['$subModules', 0],
        },
      },
    },
    {
      $sort: {
        position: 1,
        'subModules.position': 1,
      },
    },
    {
      $group: {
        _id: '$parentModule',

        id: {
          $first: '$moduleDetails._id',
        },
        name: {
          $first: '$name',
        },
        activeIconUrl: {
          $first: '$activeIconUrl',
        },
        inActiveIconUrl: {
          $first: '$inActiveIconUrl',
        },
        path: {
          $first: '$path',
        },
        permissions: {
          $first: '$modulePermissions',
        },
        position: {
          $first: '$position',
        },
        subModules: {
          $push: {
            id: '$subModules.id',
            permissions: '$subModules.permissions',
            name: '$subModules.name',
            path: '$subModules.path',
            position: '$subModules.position',
          },
        },
      },
    },
    {
      $addFields: {
        subModule: {
          $arrayElemAt: ['$subModules', 0],
        },
      },
    },
    {
      $addFields: {
        subModules: {
          $cond: [
            {
              $ifNull: ['$subModule.id', false],
            },
            '$subModules',
            null,
          ],
        },
        permissions: {
          $cond: [
            {
              $ifNull: ['$subModule.id', false],
            },
            null,
            '$permissions',
          ],
        },
      },
    },
    {
      $unset: 'subModule',
    },
    {
      $unset: '_id',
    },
    {
      $sort: {
        position: 1,
      },
    },
  ];
};

const projectOnlyIds = (roleId: string): PipelineStage[] => {
  return [
    {
      $match: {
        roleId: new mongoose.Types.ObjectId(roleId),
        $expr: {
          $gt: [{ $size: '$permissions' }, 0],
        },
      },
    },
    {
      $lookup: {
        from: 'modules',
        localField: 'parentModule',
        foreignField: '_id',
        as: 'moduleDetails',
      },
    },
    {
      $unwind: '$moduleDetails',
    },
    {
      $addFields: {
        modulePermissions: '$permissions',
        position: '$moduleDetails.position',
      },
    },
    {
      $lookup: {
        from: 'modules',
        localField: 'moduleId',
        foreignField: '_id',
        let: {
          moduleId: '$moduleId',
          parentModule: '$parentModule',
          permissions: '$permissions',
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $ne: ['$$parentModule', '$$moduleId'],
              },
            },
          },
          {
            $project: {
              _id: 0,
              id: '$_id',
              position: 1,
              permissions: '$$permissions',
            },
          },
        ],
        as: 'subModules',
      },
    },
    {
      $addFields: {
        subModules: {
          $arrayElemAt: ['$subModules', 0],
        },
      },
    },

    {
      $group: {
        _id: '$parentModule',

        id: {
          $first: '$moduleDetails._id',
        },

        permissions: {
          $first: '$modulePermissions',
        },
        position: {
          $first: '$position',
        },
        subModules: {
          $push: {
            id: '$subModules.id',
            permissions: '$subModules.permissions',

            position: '$subModules.position',
          },
        },
      },
    },
    {
      $addFields: {
        subModule: {
          $arrayElemAt: ['$subModules', 0],
        },
      },
    },
    {
      $addFields: {
        subModules: {
          $cond: [
            {
              $ifNull: ['$subModule.id', false],
            },
            '$subModules',
            null,
          ],
        },
        permissions: {
          $cond: [
            {
              $ifNull: ['$subModule.id', false],
            },
            null,
            '$permissions',
          ],
        },
      },
    },
    {
      $unset: 'subModule',
    },
    {
      $unset: '_id',
    },
  ];
};

const getRolePermissionsByRoleAggregation = (roleId: string, showOnlyIds = false): PipelineStage[] => {
  if (showOnlyIds) return projectOnlyIds(roleId);
  else return projectAllDetails(roleId);
};

export { getRolePermissionsByRoleAggregation };
