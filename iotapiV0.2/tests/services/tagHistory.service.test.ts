import { GetTagsChartDataDto, InsertTagValueDto } from '../../src/validators';

import { ITagHistoryDocument } from '../../src/models/tagHistory.model';
import TagHistoryRepository from '../../src/repositories/tagHistory.repository';
import TagHistoryService from '../../src/services/tagHistory.service';
import { getTagsChartDataAggregation } from '../../src/aggregations/tagHistory';

jest.mock('../../src/repositories/tagHistory.repository.ts');
jest.mock('../../src/aggregations/tagHistory.ts');

const mockTagHistoryRepository = new TagHistoryRepository() as jest.Mocked<TagHistoryRepository>;

describe('TagHistoryService', () => {
  let tagHistoryService: TagHistoryService;

  beforeEach(() => {
    tagHistoryService = new TagHistoryService(mockTagHistoryRepository);
  });

  it('should insert tag data in bulk successfully', async () => {
    const data: InsertTagValueDto[] = [
      {
        tagName: 'Temperature',
        address: 40001,
        value: 25,
        low: 1,
        high: 2,
        createdAt: new Date('2024-09-10T09:58:48.716+00:00'),
      },
    ];
    mockTagHistoryRepository.bulkInsert.mockResolvedValue({ insertedCount: 1 });

    const result = await tagHistoryService.bulkInsert(data);

    expect(mockTagHistoryRepository.bulkInsert).toHaveBeenCalledWith(data);
    expect(result).toEqual({ insertedCount: 1 });
  });

  it('should get tags chart data successfully', async () => {
    const mockAggregation: ITagHistoryDocument[] = [];
    const data: GetTagsChartDataDto = {
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      addresses: [40001],
    };
    mockTagHistoryRepository.aggregate.mockResolvedValue(mockAggregation);

    const result = await tagHistoryService.getTagsChartData(data);

    expect(mockTagHistoryRepository.aggregate).toHaveBeenCalledWith(getTagsChartDataAggregation(data));
    expect(result).toEqual(mockAggregation);
  });

  it('should handle errors in bulkInsert', async () => {
    const data: InsertTagValueDto[] = [
      {
        tagName: 'Vibration',
        address: 40002,
        value: 30,
        low: 1,
        high: 2,
        createdAt: new Date('2024-09-10T09:58:48.716+00:00'),
      },
    ];
    mockTagHistoryRepository.bulkInsert.mockRejectedValue(new Error('Insertion error'));

    const result = await tagHistoryService.bulkInsert(data);

    expect(result).toBeInstanceOf(Error);
    expect(result).toHaveProperty('message', 'Insertion error');
  });
});
