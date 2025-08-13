export interface ApiResponse<T> {
  statusCode: number;
  data: T;
  totalRecords?: number;
  count?: number;
  page?: number;
  message?: string;
  error?: string;
}
