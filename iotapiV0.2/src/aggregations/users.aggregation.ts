import { GetUnassignedUsersSchema, GetUsersDto } from '@src/validators';

import { ObjectId } from '@src/models';
import { PipelineStage } from 'mongoose';

const getUsersAggregation = (query: GetUsersDto): PipelineStage[] => {
  const { page = '1', limit = '10', search = '', ...filter } = query;
  const formattedFilter: any = {
    ...filter,
  };

  if (filter.group) {
    formattedFilter.groups = new ObjectId(filter.group);
    delete formattedFilter['group'];
  }

  const aggregation: PipelineStage[] = [
    {
      $match: {
        ...formattedFilter,
        $or: [
          { fullName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { whatsappNumber: { $regex: search, $options: 'i' } },
          { mobileNumber: { $regex: search, $options: 'i' } },
          { userId: { $regex: search, $options: 'i' } },
        ],
      },
    },
    {
      $lookup: {
        from: 'roles',
        localField: 'roleId',
        foreignField: '_id',
        as: 'roleDetails',
      },
    },
    {
      $unwind: '$roleDetails',
    },
    {
      $lookup: {
        from: 'usergroups',
        localField: 'groups',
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
        as: 'groups',
      },
    },
    {
      $sort: {
        createdAt: -1,
      },
    },
    {
      $group: {
        _id: null,
        data: {
          $push: '$$ROOT',
        },
        totalRecords: {
          $sum: 1,
        },
      },
    },
    {
      $unwind: {
        path: '$data',
        includeArrayIndex: 'data.serial',
      },
    },
    {
      $project: {
        _id: 0,
        id: '$data._id',
        fullName: '$data.fullName',
        email: '$data.email',
        mobileNumber: '$data.mobileNumber',
        whatsappNumber: '$data.whatsappNumber',
        groups: '$data.groups',
        clientId: '$data.clientId',
        userId: '$data.userId',
        roleId: '$data.roleId',
        roleName: '$data.roleDetails.name',
        totalRecords: 1,
        serial: {
          $add: ['$data.serial', 1],
        },
      },
    },
  ];
  aggregation.push({ $skip: (parseInt(page) - 1) * parseInt(limit) });
  aggregation.push({ $limit: parseInt(limit) });
  return aggregation;
};

const getUnassignedUsersAggregation = (query: GetUnassignedUsersSchema): PipelineStage[] => {
  const { group, clientId, status } = query;

  const aggregation: PipelineStage[] = [
    {
      $match: {
        status: status,
        groups: {
          $ne: new ObjectId(group),
        },
        clientId: new ObjectId(clientId),
      },
    },
    {
      $lookup: {
        from: 'roles',
        localField: 'roleId',
        foreignField: '_id',
        as: 'roleDetails',
      },
    },
    {
      $unwind: '$roleDetails',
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
        fullName: '$fullName',
        roleName: '$roleDetails.name',
      },
    },
  ];

  return aggregation;
};

export { getUsersAggregation, getUnassignedUsersAggregation };
