const tagHistorySchema = {
  tableName: 'tagHistory',
  columns: [
    { name: 'clientId', type: 'String' },
    { name: 'tagId', type: 'String' },
    { name: 'tagName', type: 'String' },
    { name: 'deviceId', type: 'String' },
    { name: 'deviceName', type: 'String' },
    { name: 'dataTypeId', type: 'String' },
    { name: 'dataType', type: 'String' },
    { name: 'tagAddress', type: 'UInt16' },
    { name: 'tagType', type: 'String' },
    { name: 'value', type: 'Float32' },
    { name: 'high', type: 'Float32' },
    { name: 'low', type: 'Float32' },
    { name: 'createdAt', type: 'DateTime' },
  ],
  partitionBy: 'toYYYYMMDD(createdAt)',
  orderBy: '(createdAt)',
};

export { tagHistorySchema };
