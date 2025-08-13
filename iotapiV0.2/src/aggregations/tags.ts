import { GetTagsDto, GetUnassignedTagsSchema } from '@src/validators';

import { ObjectId } from '@src/models';
import { PipelineStage } from 'mongoose';

const getTagsAggregation = (query: GetTagsDto): PipelineStage[] => {
  const { page = '1', limit = '10', search = '', ...filter } = query;
  const formattedFilter: any = {
    ...filter,
  };

  if (filter.group) {
    formattedFilter.groups = new ObjectId(filter.group);
    delete formattedFilter['group'];
  }

  let aggregation: PipelineStage[] = [
    {
      $match: formattedFilter,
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
      $unwind: {
        path: '$machineDetails',
        preserveNullAndEmptyArrays: true,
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
      $unwind: {
        path: '$dataTypeDetails',
        preserveNullAndEmptyArrays: true,
      },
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
      $unwind: {
        path: '$deviceDetails',
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $lookup: {
        from: 'registertypes',
        localField: 'registerTypeId',
        foreignField: '_id',
        as: 'registerDetails',
      },
    },
    {
      $unwind: {
        path: '$registerDetails',
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $match: {
        $or: [{ name: { $regex: search, $options: 'i' } }, { deviceName: { $regex: search, $options: 'i' } }],
      },
    },
    {
      $lookup: {
        from: 'taggroups',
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
        name: '$data.name',
        deviceId: '$data.deviceId',
        dataTypeId: '$data.dataTypeId',
        machineId: '$data.machineId',
        machineName: '$data.machineDetails.name',
        dataTypeName: '$data.dataTypeDetails.name',
        deviceName: '$data.deviceDetails.name',
        registerTypeId: '$data.registerTypeId',
        registerType: '$data.registerDetails.name',
        groups: '$data.groups',
        tagType: '$data.tagType',
        tagAddress: '$data.tagAddress',
        highValue: '$data.highValue',
        lowValue: '$data.lowValue',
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

const getUnassignedTagsAggregation = (query: GetUnassignedTagsSchema): PipelineStage[] => {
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
      $sort: {
        createdAt: -1,
      },
    },
    {
      $project: {
        _id: 0,
        id: '$_id',
        name: '$name',
      },
    },
  ];

  return aggregation;
};

export { getTagsAggregation, getUnassignedTagsAggregation };
