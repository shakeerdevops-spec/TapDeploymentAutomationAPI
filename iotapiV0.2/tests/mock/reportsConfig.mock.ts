import { ObjectId } from 'mongodb';

const CREATE_REPORT_CONFIG_DATA = {
  clientId: '5f9f1b9b3d4e8b7b3809d9bb',
  endTime: '2024-11-07T23:59:59.000Z',
  startTime: '2024-11-01T00:00:00.000Z',
  interval: 10,
};
const CREATE_REPORT_CONFIG_REQ = {
  body: CREATE_REPORT_CONFIG_DATA,
};
const GET_REPORT_CONFIG_RESPONSE = [
  {
    id: '1',
    clientId: '5f9f1b9b3d4e8b7b3809d9bb',
    startTime: new Date('2024-11-01T00:00:00.000Z'),
    endTime: new Date('2024-11-07T23:59:59.000Z'),
    interval: 10,
  },
];
const GET_REPORT_CONFIG_DETAILS_REQ = { params: { id: '1' } };

const GET_REPORT_CONFIG_DETAILS_RESPONSE = {
  clientId: new ObjectId('507f191e810c19729de860ea'),
  startTime: new Date('2024-11-01T00:00:00.000Z'),
  endTime: new Date('2024-11-07T23:59:59.000Z'),
  interval: 30,
  status: 'active',
};
const REPORT_CONFIG_ID = '1';
const GET_REPORT_CONFIG_QUERY = {
  startDate: '2024-11-01',
  endDate: '2024-11-07',
  startTime: '00:00:00',
  endTime: '23:59:59',
  page: 0,
  limit: 10,
};
const UPDATE_REPORT_CONFIG_REQ = {
  endTime: '2024-11-07T23:59:59.000Z',
  status: 'inactive',
};

const DELETE_REPORT_CONFIG_REQ = {
  id: '607c191e810c19729de860ea',
};
const REPORT_CONFIG_AGGREGATION_PIPELINE = [
  {
    $match: {
      startTime: {
        $gte: '2024-11-01T00:00:00.000Z', // Match start date
        $lte: '2024-11-07T23:59:59.000Z', // Match end date
      },
    },
  },
  { $skip: 0 },
  { $limit: 10 },
];

export {
  CREATE_REPORT_CONFIG_DATA,
  CREATE_REPORT_CONFIG_REQ,
  DELETE_REPORT_CONFIG_REQ,
  GET_REPORT_CONFIG_DETAILS_REQ,
  GET_REPORT_CONFIG_DETAILS_RESPONSE,
  GET_REPORT_CONFIG_QUERY,
  GET_REPORT_CONFIG_RESPONSE,
  REPORT_CONFIG_AGGREGATION_PIPELINE,
  REPORT_CONFIG_ID,
  UPDATE_REPORT_CONFIG_REQ,
};
