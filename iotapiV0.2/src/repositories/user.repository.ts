import { CreateUserDto, GetUsersDto, UpdateUserDto } from '@src/validators';

import { IUserDocument } from '@src/models/user.model';
import Logger from '@src/common/logger/logger';
import { PipelineStage } from 'mongoose';
import { User } from '@src/models';

class UserRepository {
  public async createUser(data: CreateUserDto): Promise<IUserDocument> {
    Logger.info('User - repositories - createUser');
    return User.create(data);
  }

  public async find(query: GetUsersDto): Promise<IUserDocument[]> {
    Logger.info('User - repositories - find');
    return User.find(query).exec();
  }

  public async findById(id: string): Promise<IUserDocument | null> {
    Logger.info('User - repositories - findById');
    return User.findById(id).exec();
  }

  public async findByEmail(email: string): Promise<IUserDocument | null> {
    Logger.info('User - repositories - findByEmail');
    return User.findOne({ email }).select('+password').exec();
  }
  public async findByIdAndUpdate(id: string, data: UpdateUserDto): Promise<IUserDocument | null> {
    return User.findByIdAndUpdate(id, data, { new: true }).exec();
  }
  public async updateOne(id: string, data: any): Promise<any | null> {
    Logger.info('User - repositories - updateOne');
    return User.updateOne({ _id: id }, [data]).exec();
  }
  public async bulkWrite(operations: any[]): Promise<any> {
    Logger.info('User - repositories - bulkWrite');
    return User.bulkWrite(operations);
  }
  public async delete(id: string): Promise<IUserDocument | null> {
    Logger.info('User - repositories - delete');
    return User.findByIdAndDelete(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IUserDocument[]> {
    Logger.info('User - repositories - aggregate');
    return User.aggregate(pipeline).exec();
  }
}

export default UserRepository;
