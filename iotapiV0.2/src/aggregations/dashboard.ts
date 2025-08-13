import { GetDashboardsSchemaDto } from '@src/validators';
import { PipelineStage, Types } from 'mongoose';

const getDashboardsAggregation = (reqQuery: GetDashboardsSchemaDto): PipelineStage[] => {
  const { status, clientId, searchValue = '', sortBy, limit = '10', page = '1', ...rest } = reqQuery;
  const parsedLimit = parseInt(limit, 10);
  const parsedPage = parseInt(page, 10);

  const pipeline: PipelineStage[] = [
    {
      $match: {
        status,
        ...(clientId && { clientId: new Types.ObjectId(clientId) }),
        ...(searchValue && { title: { $regex: `${searchValue}`, $options: 'i' } }),
        ...rest,
      },
    },
    {
      $sort: {
        createdAt: -1,
      },
    },
    {
      $lookup: {
        from: 'clients',
        localField: 'clientId',
        foreignField: '_id',
        pipeline: [
          {
            $project: {
              _id: 0,
              id: '$_id',
              clientName: 1,
            },
          },
        ],
        as: 'clientDetails',
      },
    },
    {
      $unwind: {
        path: '$clientDetails',
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        clientName: '$clientDetails.clientName',
      },
    },
    {
      $project: {
        clientDetails: 0,
      },
    },
    {
      $group: {
        _id: null,
        dashboards: {
          $push: {
            _id: '$_id',
            title: '$title',
            clientName: '$clientName',
            createdAt: '$createdAt',
            updatedAt: '$updatedAt',
          },
        },
        totalRecords: { $sum: 1 },
      },
    },
    {
      $unwind: {
        path: '$dashboards',
        includeArrayIndex: 'serial',
      },
    },
    {
      $project: {
        _id: 0,
        totalRecords: 1,
        id: '$dashboards._id',
        title: '$dashboards.title',
        clientName: '$dashboards.clientName',
        createdAt: '$dashboards.createdAt',
        updatedAt: '$dashboards.updatedAt',
        serial: { $add: ['$serial', 1] },
      },
    },
    {
      $skip: (parsedPage - 1) * parsedLimit,
    },
    {
      $limit: parsedLimit,
    },
  ];

  return pipeline;
};

export { getDashboardsAggregation };
