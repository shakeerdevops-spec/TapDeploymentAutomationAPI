import { ApiResponse } from '@src/interfaces';

export const formatResponse = <T>(
  statusCode: number,
  data: T,
  totalRecords?: number,
  page?: number,
  message?: string,
  error?: string,
): ApiResponse<T> => {
  const response: ApiResponse<T> = {
    statusCode,
    data,
    totalRecords,
    page,
    message,
    error,
  };

  if (Array.isArray(data)) {
    response.count = data.length;
    if (data.length > 0) {
      response.totalRecords = data[0].totalRecords;
    }
  }

  return response;
};
