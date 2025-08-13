import {
  createUserSchema,
  deleteUserSchema,
  getUnassignedUsersSchema,
  getUserSchema,
  getUsersSchema,
  updateUserSchema,
} from '@src/validators';

import { Router } from 'express';
import { UserController } from '@src/controllers/V1';
import { validateRequest } from '@src/middlewares';

const router = Router();
const userController = new UserController();

/**
 * @swagger
 *  /user:
 *   post:
 *     summary: Create a new user
 *     description: This endpoint creates a new user.
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUser'
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createUserSchema), userController.createUser);

/**
 * @swagger
 *  /user:
 *   post:
 *     summary: Get users list
 *     description: This endpoint Gets all users list
 *     tags:
 *       - Users
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getUsersSchema'
 *     responses:
 *       201:
 *         description: Users list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/', validateRequest(getUsersSchema), userController.getUsers);

/**
 * @swagger
 *  /user:
 *   post:
 *     summary: Get unassigned users list
 *     description: This endpoint Gets all unassigned users list
 *     tags:
 *       - Users
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getUnassignedUsersSchema'
 *     responses:
 *       201:
 *         description: Users list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/unassigned', validateRequest(getUnassignedUsersSchema), userController.getUnassignedUsers);

/**
 * @swagger
 *  /user:
 *   post:
 *     summary: Get user details by userId
 *     description: This endpoint gets user details by userId
 *     tags:
 *       - Users
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getUserSchema'
 *     responses:
 *       201:
 *         description: Users details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:userId', validateRequest(getUserSchema), userController.getUserById);

/**
 * @swagger
 *  /user:
 *   post:
 *     summary: Update user by userId
 *     description: This endpoint updates user details by userId
 *     tags:
 *       - Users
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updateUserSchema'
 *     responses:
 *       201:
 *         description: User updated successfully
 *       400:
 *         description: Invalid input
 */
router.put('/:userId', validateRequest(updateUserSchema), userController.updateUser);

/**
 * @swagger
 *  /user:
 *   post:
 *     summary: Delete user by userId
 *     description: This endpoint deletes user by userId
 *     tags:
 *       - Users
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/deleteUserSchema'
 *     responses:
 *       201:
 *         description: User deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/:userId', validateRequest(deleteUserSchema), userController.deleteUser);

export default router;
