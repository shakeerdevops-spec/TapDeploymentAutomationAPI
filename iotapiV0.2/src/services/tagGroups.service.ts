import { CreateTagGroupsSchemaDto, GetTagGroupsSchemaDto, UpdateTagGroupsSchemaDto } from '@src/validators';
import { TagGroupsRepository, TagRepository } from '@src/repositories';
import { generateBulkOperations, getListOfIdsUpdateQuery } from '@src/queries/common.queries';
import { getTagGroupWithTagDetailsAggregation, getTagGroupsWithTagsCountAggregation } from '@src/aggregations';

import { ITagGroups } from '@src/interfaces';
import { IUserDocument } from '@src/models/user.model';
import Logger from '@src/common/logger/logger';
import { Request } from 'express';
import { STATUSES } from '@src/constants';

class TagGroupsService {
  private tagGroupsRepository: TagGroupsRepository;
  private tagRepository: TagRepository;
  constructor(
    tagGroupsRepository: TagGroupsRepository = new TagGroupsRepository(),
    tagRepository: TagRepository = new TagRepository(),
  ) {
    this.tagGroupsRepository = tagGroupsRepository;
    this.tagRepository = tagRepository;
  }

  public async createTagGroup(groupData: CreateTagGroupsSchemaDto): Promise<ITagGroups> {
    Logger.info('TagGroup - services - createTagGroup');
    return this.tagGroupsRepository.create(groupData);
  }

  public async getGroupsWithTags(req: Request): Promise<ITagGroups[]> {
    Logger.info('TagGroup - services - getGroupsWithTags');
    const { clientId } = req.user as unknown as IUserDocument;
    const filter = req.query as GetTagGroupsSchemaDto;

    const reqQuery: Record<string, any> = {
      clientId,
      status: STATUSES.ACTIVE,
    };
    if (filter?.search) {
      const searchVal = filter.search.trim();
      if (searchVal) {
        reqQuery.$or = [{ name: { $regex: searchVal, $options: 'i' } }];
      }
    }
    const pipeline = getTagGroupsWithTagsCountAggregation(reqQuery);
    const result = await this.tagGroupsRepository.aggregate(pipeline);
    return result;
  }
  public async getTagGroupById(id: string): Promise<ITagGroups | null> {
    Logger.info('TagGroup - services - getTagGroupById');
    const aggregationPipeline = getTagGroupWithTagDetailsAggregation(id);
    const result = await this.tagGroupsRepository.aggregate(aggregationPipeline);
    return result.length > 0 ? result[0] : null;
  }
  public async updateTagGroup(id: string, data: UpdateTagGroupsSchemaDto) {
    Logger.info('TagGroup - services - updateTagGroup');
    const { tags, ...rest } = data;
    const { newTags = [], removeTags = [] } = tags || {};
    if (newTags.length > 0 || removeTags.length > 0) {
      const Operations = generateBulkOperations(id, newTags, removeTags, 'groups', '_id');
      if (Operations.length > 0) {
        await this.tagRepository.bulkWrite(Operations);
      }
    }
    const updateQuery = {
      $set: {
        ...getListOfIdsUpdateQuery({
          field: 'tags',
          new: newTags,
          removed: removeTags,
        }),
        ...rest,
      },
    };
    await this.tagGroupsRepository.updateOne(id, updateQuery);
    return this.getTagGroupById(id);
  }
  public async deleteTagGroup(id: string): Promise<ITagGroups | null> {
    Logger.info('TagGroup - services - deleteTagGroup');
    const tagGroup = await this.tagGroupsRepository.findByIdAndUpdate(id, { status: STATUSES.INACTIVE });

    if (tagGroup) {
      const userUpdateOperations: any[] = [];
      if (tagGroup.tags && tagGroup.tags.length > 0) {
        tagGroup.tags.forEach((tagId) => {
          userUpdateOperations.push({
            updateOne: {
              filter: { _id: tagId },
              update: { $pull: { tagGroups: id } },
            },
          });
        });
        await this.tagRepository.bulkWrite(userUpdateOperations);
      }
    }
    return tagGroup;
  }
}

export default TagGroupsService;
