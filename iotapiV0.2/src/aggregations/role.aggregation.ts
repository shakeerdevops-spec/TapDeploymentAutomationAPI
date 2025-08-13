import { GetRolesDto } from '@src/validators';
import { PipelineStage } from 'mongoose';

const getRolesAggregation = (reqQuery: GetRolesDto): PipelineStage[] => {
  const { status, clientId, searchValue } = reqQuery;
  const aggregation: PipelineStage[] = [
    {
      $match: {
        status,
        isSuperAdmin: clientId ? false : true, // if a client user login, do not send super admin role in response
        $or: [{ clientId: clientId as unknown as string }, { clientId: { $exists: false } }],
        name: { $regex: `${searchValue}`, $options: 'i' },
      },
    },
    {
      $project: {
        _id: 0,
        id: '$_id',
        name: 1,
        status: 1,
        clientId: 1,
      },
    },
  ];

  return aggregation;
};

export { getRolesAggregation };
