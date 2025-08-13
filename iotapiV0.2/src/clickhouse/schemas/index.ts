interface Column {
  name: string;
  type: string;
}

export interface ClickHouseTableSchema {
  tableName: string;
  columns: Column[];
  partitionBy: string;
  orderBy: string;
}
