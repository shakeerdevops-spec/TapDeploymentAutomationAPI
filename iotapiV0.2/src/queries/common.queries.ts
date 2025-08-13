import { ObjectId } from '@src/models';

const getListOfIdsUpdateQuery = (data: { field: string; new: string[]; removed: string[] }) => {
  const { field, new: newList, removed: removedList } = data;

  return {
    [field]: {
      $setUnion: [
        {
          $filter: {
            input: `$${field}`,
            cond: {
              $not: { $in: ['$$this', removedList.map((id) => new ObjectId(id))] },
            },
          },
        },
        newList.map((id) => new ObjectId(id)),
      ],
    },
  };
};

const generateBulkOperations = (
  updateId: string,
  add: string[],
  remove: string[],
  field: string,
  docIdField: string,
) => {
  const operations: any[] = [];

  add.forEach((docId) => {
    operations.push({
      updateOne: {
        filter: { [docIdField]: docId },
        update: { $addToSet: { [field]: updateId } },
      },
    });
  });
  remove.forEach((docId) => {
    operations.push({
      updateOne: {
        filter: { [docIdField]: docId },
        update: { $pull: { [field]: updateId } },
      },
    });
  });

  return operations;
};

export { getListOfIdsUpdateQuery, generateBulkOperations };
