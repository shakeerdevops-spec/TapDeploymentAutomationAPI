import { ITagHistoryDocument } from '@src/models/tagHistory.model';
import { InsertTagValueDto } from '@src/validators';
import { PipelineStage } from 'mongoose';
import { TagHistory } from '@src/models';

class TagHistoryRepository {
  public async bulkInsert(data: InsertTagValueDto[]): Promise<object | null> {
    return TagHistory.insertMany(data, { ordered: false });
  }

  public async find(query: object): Promise<ITagHistoryDocument[]> {
    return TagHistory.find(query).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<ITagHistoryDocument[]> {
    return TagHistory.aggregate(pipeline, { allowDiskUse: true }).exec();
  }
}

export default TagHistoryRepository;
