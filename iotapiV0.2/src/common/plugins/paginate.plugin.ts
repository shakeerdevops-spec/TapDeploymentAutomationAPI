import { Document, PopulateOptions, Schema } from 'mongoose';

interface PaginateOptions {
  sortBy?: string; // Sorting criteria using format: sortField:(desc|asc)
  populate?: string; // Populate fields, e.g., "field1,field2.subfield"
  limit?: number; // Number of results per page
  page?: number; // Current page
}

interface PaginateResult<T> {
  results: T[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}

const paginate = <T extends Document>(schema: Schema) => {
  /**
   * Query for documents with pagination
   * @param filter - Mongo filter
   * @param options - Query options
   * @returns A promise that resolves to the pagination result
   */
  schema.statics.paginate = async function (
    filter: any = {},
    options: PaginateOptions = {},
  ): Promise<PaginateResult<T>> {
    // Determine sorting criteria
    let sort = '';
    if (options.sortBy) {
      const sortingCriteria = options.sortBy.split(',').map((sortOption) => {
        const [key, order] = sortOption.split(':');
        return (order === 'desc' ? '-' : '') + key;
      });
      sort = sortingCriteria.join(' ');
    } else {
      sort = 'createdAt';
    }

    // Set limit and page values
    const limit = options.limit && options.limit > 0 ? options.limit : 10;
    const page = options.page && options.page > 0 ? options.page : 1;
    const skip = (page - 1) * limit;

    // Count total documents and find paginated documents
    const countPromise = this.countDocuments(filter).exec();
    let docsQuery = this.find(filter).sort(sort).skip(skip).limit(limit);

    // Handle population of fields
    if (options.populate) {
      options.populate.split(',').forEach((populateOption) => {
        docsQuery = docsQuery.populate(populateOption as unknown as PopulateOptions);
      });
    }

    const docsPromise = docsQuery.exec();

    // Await both promises
    const [totalResults, results] = await Promise.all([countPromise, docsPromise]);

    // Calculate total pages
    const totalPages = Math.ceil(totalResults / limit);

    // Return result
    return {
      results,
      page,
      limit,
      totalPages,
      totalResults,
    };
  };
};

export default paginate;
