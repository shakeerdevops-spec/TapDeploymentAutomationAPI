import { Model } from 'mongoose';

// Extend the Mongoose Model interface
declare module 'mongoose' {
  interface Model<T extends Document> {
    paginate(
      filter?: any,
      options?: {
        sortBy?: string;
        populate?: string;
        limit?: number;
        page?: number;
      },
    ): Promise<{
      results: T[];
      page: number;
      limit: number;
      totalPages: number;
      totalResults: number;
    }>;
  }
}
