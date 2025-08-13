import { GetTagsChartDataDto, InsertTagValueDto } from '@src/validators';

import { IChartData } from '@src/interfaces';
import { TagHistoryRepository } from '@src/repositories';
import { getTagsChartDataAggregation } from '@src/aggregations/tagHistory';

class TagHistoryService {
  private tagHistoryRepository: TagHistoryRepository;

  constructor(tagHistoryRepository: TagHistoryRepository = new TagHistoryRepository()) {
    this.tagHistoryRepository = tagHistoryRepository;
  }

  public async bulkInsert(list: InsertTagValueDto[]): Promise<object | null> {
    try {
      const resp = await this.tagHistoryRepository.bulkInsert(list);
      return resp;
    } catch (error: any) {
      return error;
    }
  }

  public async getTagsChartData(reqBody: GetTagsChartDataDto): Promise<IChartData[]> {
    const aggregation = getTagsChartDataAggregation(reqBody);
    const resp = (await this.tagHistoryRepository.aggregate(aggregation)) as unknown as IChartData[];
    return resp;
  }
}

export default TagHistoryService;
