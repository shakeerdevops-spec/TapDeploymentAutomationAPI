import { CreateUserDto, GetUnassignedUsersSchema, GetUsersDto, UpdateUserDto } from '@src/validators';
import { LOG_ACTIONS, LOG_MODULES, STATUSES } from '@src/constants';
import { LogRepository, RoleRepository, UserGroupsRepository, UserRepository } from '@src/repositories';
import { generateBulkOperations, getListOfIdsUpdateQuery } from '@src/queries/common.queries';
import { generateRandomStr, hashPassword } from '@src/utils';
import { getUnassignedUsersAggregation, getUsersAggregation } from '@src/aggregations';

import { COMPANY_NAME } from '@src/config';
import { IUser } from '@src/interfaces';
import { IUserDocument } from '@src/models/user.model';
import Logger from '@src/common/logger/logger';
import NotificationService from './notification.service';
import { ObjectId } from '@src/models';
import { Request } from 'express';
import registerEmailTemplate from '@src/templates/demoEmailTemplates/registerEmailTemplate';

class UserService {
  private userRepository: UserRepository;
  private userGroupsRepository: UserGroupsRepository;
  private logRepository: LogRepository;
  private roleRepository: RoleRepository;

  constructor(
    userRepository: UserRepository = new UserRepository(),
    userGroupsRepository: UserGroupsRepository = new UserGroupsRepository(),
    logRepository: LogRepository = new LogRepository(),
    roleRepository: RoleRepository = new RoleRepository(),
  ) {
    this.userRepository = userRepository;
    this.userGroupsRepository = userGroupsRepository;
    this.logRepository = logRepository;
    this.roleRepository = roleRepository;
  }

  public async createUser(req: Request): Promise<IUser> {
    Logger.info('User - services - createUser');
    const userData: CreateUserDto = req.body;
    const createdBy = req.user as unknown as IUserDocument;
    const password = generateRandomStr(6);
    const hashedPassword = await hashPassword(password);
    const data = { ...userData, password: hashedPassword };
    const emailBody = registerEmailTemplate(userData.fullName, password, userData.email, COMPANY_NAME);
    const user = await this.userRepository.createUser(data);
    if (userData.groups && userData.groups.length > 0) {
      const bulkOperations = userData.groups.map((groupId) => ({
        updateOne: {
          filter: { _id: groupId },
          update: { $addToSet: { users: user._id } },
        },
      }));
      await this.userGroupsRepository.bulkWrite(bulkOperations);
    }
    await NotificationService.sendEmail([userData.email], 'Account created', emailBody);
    await this.addLog(createdBy, user, LOG_ACTIONS.CREATE);
    return user;
  }

  public async getUsers(req: Request): Promise<IUser[]> {
    Logger.info('User - services - getUsers');
    const { clientId } = req.user as unknown as IUserDocument;
    const reqQuery = req.query as unknown as GetUsersDto;

    if (clientId) {
      reqQuery.clientId = clientId as unknown as string;
    }

    reqQuery.status = reqQuery.status || STATUSES.ACTIVE;

    const aggregation = getUsersAggregation(reqQuery);
    const resp = await this.userRepository.aggregate(aggregation);
    return resp;
  }

  public async getUserById(userId: string): Promise<IUser | null> {
    Logger.info('User - services - getUserById');
    return this.userRepository.findById(userId);
  }

  public async getUserByEmail(email: string): Promise<IUserDocument | null> {
    Logger.info('User - services - getUserByEmail');
    return this.userRepository.findByEmail(email);
  }

  public async getUnassignedUsers(req: Request): Promise<IUserDocument[] | null> {
    Logger.info('User - services - getUnassignedUsers');
    const { clientId } = req.user as unknown as IUserDocument;
    const reqQuery = req.query as unknown as GetUnassignedUsersSchema;

    if (clientId) {
      reqQuery.clientId = clientId as unknown as string;
    }

    reqQuery.status = reqQuery.status || STATUSES.ACTIVE;

    const aggregation = getUnassignedUsersAggregation(reqQuery);
    const resp = await this.userRepository.aggregate(aggregation);
    return resp;
  }

  public async updateUser(req: Request) {
    Logger.info('User - services - updateUser');
    const userId: string = req.params.userId;
    const data: UpdateUserDto = req.body;
    const updatedBy = req.user as unknown as IUserDocument;
    const { groups, roleId, ...rest } = data;
    const { addGroups = [], removeGroups = [] } = groups || {};
    const operations = generateBulkOperations(userId, addGroups, removeGroups, 'users', '_id');

    const prevData = await this.userRepository.findById(userId);
    if (operations.length > 0) {
      await this.userGroupsRepository.bulkWrite(operations);
    }
    const updateQuery = {
      $set: {
        ...getListOfIdsUpdateQuery({
          field: 'groups',
          new: addGroups,
          removed: removeGroups,
        }),
        roleId: new ObjectId(roleId),
        ...rest,
      },
    };
    await this.userRepository.updateOne(userId, updateQuery);
    if (prevData) {
      this.addUpdateLog(prevData, data, updatedBy);
    }

    return data;
  }

  private async addUpdateLog(prevData: IUserDocument, updatedData: UpdateUserDto, updatedBy: IUserDocument) {
    let description = ``;
    let totalUpdatedKeys = 0;
    let keysLogged = 0;
    new Promise((resolve) => {
      Object.keys(updatedData).forEach(async (key, index) => {
        if (key !== 'groups') {
          if (key === 'roleId' && prevData.roleId.toString() !== updatedData.roleId) {
            totalUpdatedKeys++;
            const rolesDetails = await this.roleRepository.aggregate([
              {
                $match: {
                  _id: {
                    $in: [prevData.roleId, new ObjectId(updatedData.roleId)],
                  },
                },
              },
              {
                $project: {
                  _id: 0,
                  id: '$_id',
                  name: 1,
                },
              },
            ]);
            if (rolesDetails?.length === 2) {
              const prevRoleName = rolesDetails.find(
                (role) => role.id?.toString() === prevData.roleId.toString(),
              )?.name;
              const currentRoleName = rolesDetails.find((role) => role.id?.toString() === updatedData.roleId)?.name;
              description += `role from "${prevRoleName}" to "${currentRoleName}"`;
              keysLogged++;
              if (totalUpdatedKeys === keysLogged) {
                resolve(true);
              }
            }
          } else if (
            key !== 'roleId' &&
            prevData[key as keyof IUserDocument] !== updatedData[key as keyof UpdateUserDto]
          ) {
            totalUpdatedKeys++;
            description += `${key} from "${prevData[key as keyof IUserDocument]}" to "${updatedData[key as keyof UpdateUserDto]}" `;
            keysLogged++;
          }
        }
        if (index === Object.keys(updatedData).length - 1 && totalUpdatedKeys === keysLogged) {
          resolve(true);
        }
      });
    }).then(() => {
      this.addLog(updatedBy, prevData, LOG_ACTIONS.UPDATE, description);
    });
  }

  public async deleteUser(req: Request): Promise<IUser | null> {
    Logger.info('UserService - services - deleteUser');
    const userId: string = req.params.userId;
    const deletedBy = req.user as unknown as IUserDocument;
    const user = await this.userRepository.delete(userId);
    if (user) {
      const groupUpdateOperations: any[] = [];
      if (user.groups && user.groups.length > 0) {
        user.groups.forEach((groupId) => {
          groupUpdateOperations.push({
            updateOne: {
              filter: { _id: groupId },
              update: { $pull: { users: userId } },
            },
          });
        });
        await this.userGroupsRepository.bulkWrite(groupUpdateOperations);
      }

      await this.addLog(deletedBy, user, LOG_ACTIONS.DELETE);
    }
    return user;
  }

  private async addLog(actionBy: IUserDocument, user: IUserDocument, action: string, description: string = '') {
    try {
      const logData = {
        clientId: (user.clientId as unknown as string) ?? '',
        description: `${actionBy.fullName}(${actionBy.userId}) ${action}d ${user.fullName}(${user.userId}) ${description}`,
        action: action,
        module: LOG_MODULES.USER,
      };
      await this.logRepository.create(logData);
    } catch (e) {
      Logger.error('Error while adding log', e);
    }
  }
}

export default UserService;
