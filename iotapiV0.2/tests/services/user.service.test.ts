import { CREATE_USER_DATA, GET_USERS_RESPONSE, GET_USER_DETAILS_RESP, UPDATE_USER_DATA, USER_ID } from '../mock';
import { CreateUserDto, UpdateUserDto } from '../../src/validators';
import { generateRandomStr, hashPassword } from '../../src/utils/index';

import { STATUSES } from '../../src/constants';
import UserRepository from '../../src/repositories/user.repository';
import UserService from '../../src/services/user.service';

jest.mock('../../src/repositories/user.repository.ts');
jest.mock('../../src/utils/index.ts');

describe('UserService', () => {
  let userRepository: jest.Mocked<UserRepository>;
  let userService: UserService;

  beforeEach(() => {
    userRepository = new UserRepository() as jest.Mocked<UserRepository>;
    userService = new UserService(userRepository);
  });

  describe('createUser', () => {
    it('should create a user and return created user', async () => {
      const req = CREATE_USER_DATA as CreateUserDto;

      const createdUser = { id: USER_ID, ...req, status: STATUSES.ACTIVE };
      (userRepository.createUser as jest.Mock).mockResolvedValue(createdUser);
      (generateRandomStr as jest.Mock).mockReturnValue('123456');
      (hashPassword as jest.Mock).mockReturnValue('djkfkjj4568bnbmbnnmgsdf7987987dsf7g');
      const result = await userService.createUser(req);

      expect(userRepository.createUser).toHaveBeenCalledWith({
        ...req,
        password: 'djkfkjj4568bnbmbnnmgsdf7987987dsf7g',
      });
      expect(result).toEqual(createdUser);
    });
  });

  describe('getUsers', () => {
    it('should return a list of users', async () => {
      const users = GET_USERS_RESPONSE;
      (userRepository.find as jest.Mock).mockResolvedValue(users);

      const result = await userService.getUsers();

      expect(userRepository.find).toHaveBeenCalledWith({ status: STATUSES.ACTIVE });
      expect(result).toEqual(users);
    });
  });

  describe('getUserById', () => {
    it('should return a user by ID', async () => {
      const userId = USER_ID;

      const user = GET_USER_DETAILS_RESP;
      (userRepository.findById as jest.Mock).mockResolvedValue(user);

      const result = await userService.getUserById(userId);

      expect(userRepository.findById).toHaveBeenCalledWith(USER_ID);
      expect(result).toEqual(user);
    });

    it('should return null if user not found', async () => {
      const userId = USER_ID;

      (userRepository.findById as jest.Mock).mockResolvedValue(null);

      const result = await userService.getUserById(userId);

      expect(userRepository.findById).toHaveBeenCalledWith(USER_ID);
      expect(result).toBeNull();
    });
  });

  describe('updateUser', () => {
    it('should update a user and return updated user', async () => {
      const userId = USER_ID;
      const reqData = UPDATE_USER_DATA as UpdateUserDto;

      const updatedUser = { id: userId, ...reqData };
      (userRepository.updateUser as jest.Mock).mockResolvedValue(updatedUser);

      const result = await userService.updateUser(userId, reqData);

      expect(userRepository.updateUser).toHaveBeenCalledWith(USER_ID, reqData);
      expect(result).toEqual(updatedUser);
    });

    it('should return null if user not found', async () => {
      const userId = USER_ID;
      const reqData = UPDATE_USER_DATA as UpdateUserDto;

      (userRepository.updateUser as jest.Mock).mockResolvedValue(null);

      const result = await userService.updateUser(userId, reqData);

      expect(userRepository.updateUser).toHaveBeenCalledWith(USER_ID, reqData);
      expect(result).toBeNull();
    });
  });

  describe('deleteUser', () => {
    it('should delete a user and return success', async () => {
      const userId = USER_ID;
      (userRepository.delete as jest.Mock).mockResolvedValue({ id: userId });

      const result = await userService.deleteUser(userId);

      expect(userRepository.delete).toHaveBeenCalledWith(userId);
      expect(result).toEqual({ id: userId });
    });

    it('should return null if user not found', async () => {
      const userId = USER_ID;
      const reqData = { status: STATUSES.INACTIVE } as UpdateUserDto;
      (userRepository.delete as jest.Mock).mockResolvedValue(null);

      const result = await userService.deleteUser(userId);

      expect(userRepository.delete).toHaveBeenCalledWith(userId);
      expect(result).toBeNull();
    });
  });
});
