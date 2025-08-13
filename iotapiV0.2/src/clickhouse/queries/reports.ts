import { IReportConfigTags } from '@src/interfaces';
import { tagHistorySchema } from '../schemas/tagHistory';

const getReportsQuery = (resp: IReportConfigTags, limit: number, page: number) => {
  const { tags, startTime, endTime, interval } = resp;
  let selectedColumns = 'createdAt';
  const tableColumns: string[] = [];

  tags.forEach((tag) => {
    selectedColumns += `, MAX(IF(tagId = '${tag.id}', value, NULL)) AS ` + '`' + tag.name + '`';
    tableColumns.push(tag.name);
  });

  const query = `SELECT 
                rowNumberInAllBlocks() +1 AS serial, 
                createdAt, ${tableColumns.map((column) => `\`${column}\``).join(', ')}
                FROM (
                     SELECT ${selectedColumns} 
                     FROM IOT.${tagHistorySchema.tableName} 
                     WHERE createdAt >= '${startTime}' AND createdAt < '${endTime}'
                     GROUP BY createdAt
                     HAVING (toUnixTimestamp(createdAt) - (
                          SELECT toUnixTimestamp(min(createdAt))
                          FROM IOT.tagHistory
                          WHERE createdAt >= '${startTime}' 
                          AND createdAt < '${endTime}'
                      )) % ${interval} = 0
                     ORDER BY createdAt DESC )
                LIMIT ${limit} 
                OFFSET ${(page - 1) * limit}`;
  return { query };
};

export { getReportsQuery };
