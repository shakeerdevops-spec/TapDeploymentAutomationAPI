import { CLICK_HOUSE_DATABASE, CLICK_HOUSE_HOST, CLICK_HOUSE_PASSWORD, CLICK_HOUSE_USER } from '@src/config';
import { DataFormat, InsertResult, createClient } from '@clickhouse/client';

import { ClickHouseTableSchema } from './schemas';
import Logger from '@src/common/logger/logger';
import { NodeClickHouseClient } from '@clickhouse/client/dist/client';
import { tagHistorySchema } from './schemas/tagHistory';

interface QueryResult {
  data: any[];
  meta: { name: string; type: string }[];
  rows: number;
  rows_before_limit_at_least?: number;
}

class ClickHouse {
  private client: NodeClickHouseClient | null;

  constructor() {
    this.client = this.connectToClickHouseClient();
    this.createDatabaseIfNotExists(CLICK_HOUSE_DATABASE);
  }

  connectToClickHouseClient = (): NodeClickHouseClient | null => {
    try {
      const client = createClient({
        url: CLICK_HOUSE_HOST,
        username: CLICK_HOUSE_USER,
        password: CLICK_HOUSE_PASSWORD,
      });

      return client;
    } catch (error) {
      Logger.error('Error connecting to ClickHouse:', error);
    }
    return null;
  };

  createDatabaseIfNotExists = async (databaseName: string) => {
    const createDatabaseQuery = `
    CREATE DATABASE IF NOT EXISTS ${databaseName};
  `;
    try {
      if (this.client) {
        await this.client.query({ query: createDatabaseQuery });
        this.createDefaultTables();
      }
      Logger.info(`Database ${databaseName} created or already exists.`);
    } catch (err) {
      Logger.error('Error creating database:', err);
    }
  };

  createDefaultTables = async () => {
    try {
      const tables = [tagHistorySchema];
      tables.forEach(async (table) => {
        await this.createTableIfNotExists(table);
      });
    } catch (error) {
      Logger.error('Error creating default tables:', error);
    }
  };

  createTableIfNotExists = async (tableSchema: ClickHouseTableSchema) => {
    const columnDefinitions = tableSchema.columns.map((col) => `${col.name} ${col.type}`).join(', ');

    const createTableQuery = `
    CREATE TABLE IF NOT EXISTS ${CLICK_HOUSE_DATABASE}.${tableSchema.tableName} (
      ${columnDefinitions}
    ) ENGINE = MergeTree()
    PARTITION BY ${tableSchema.partitionBy}
    ORDER BY ${tableSchema.orderBy};
  `;

    try {
      if (this.client) {
        await this.client.query({ query: createTableQuery });
      }
      Logger.info(`Table ${tableSchema.tableName} created or already exists.`);
    } catch (err) {
      Logger.error('Error creating table:', err);
    }
  };

  insertData = async (
    tableName: string,
    data: any[],
    format: DataFormat | undefined = 'JSONEachRow',
  ): Promise<InsertResult | null> => {
    try {
      if (this.client) {
        const resp: InsertResult = await this.client.insert({
          table: `${CLICK_HOUSE_DATABASE}.${tableName}`,
          values: data,
          format: format,
        });
        return resp;
      }
    } catch (error) {
      Logger.error('Error inserting data:', error);
    }
    return null;
  };

  getTableData = async (query: string): Promise<QueryResult> => {
    let result: QueryResult = { data: [], rows: 0, meta: [] };
    try {
      if (this.client) {
        const data = await this.client.query({ query });
        result = (await data.json()) as unknown as QueryResult;
      }
    } catch (error) {
      Logger.error('Error fetching table data:', error);
    }
    return result;
  };
}

export default new ClickHouse();
