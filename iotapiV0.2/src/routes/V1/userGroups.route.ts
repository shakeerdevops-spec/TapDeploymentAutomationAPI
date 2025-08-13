import {
  createUserGroupsSchema,
  deleteUserGroupsSchema,
  getUserGroupSchema,
  getUserGroupsSchema,
  updateUserGroupsSchema,
} from '@src/validators';

import { Router } from 'express';
import { UserGroupController } from '@src/controllers/V1';
import { validateRequest } from '@src/middlewares';

const router = Router();
const userGroupController = new UserGroupController();

/**
 * @swagger
 * /userGroup:
 *   post:
 *     summary: Create a new userGroup
 *     description: This endpoint creates a new userGroup.
 *     userGroups:
 *       - userGroup
 * /group:
 *   post:
 *     summary: Create a new group
 *     description: This endpoint creates a new group.
 *     groups:
 *       - group
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/userGroup'
 *     responses:
 *       201:
 *         description: Process userGroup  created successfully
 *             $ref: '#/components/schemas/group'
 *     responses:
 *       201:
 *         description: Process group  created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createUserGroupsSchema), userGroupController.createGroup);

/**
 *
 * @swagger
 * /userGroup:
 *   get:
 *     summary: Get userGroups
 *     description: Retrieve a list of all userGroups.
 *     userGroups:
 *       - userGroups
 *     responses:
 *       200:
 *         description: A list of userGroups
 * /group:
 *   get:
 *     summary: Get groups
 *     description: Retrieve a list of all groups.
 *     groups:
 *       - groups
 *     responses:
 *       200:
 *         description: A list of groups
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/userGroup'
 *       404:
 *         description: No process userGroup  found
 *                 $ref: '#/components/schemas/group'
 *       404:
 *         description: No process group  found
 */
router.get('/', validateRequest(getUserGroupsSchema), userGroupController.getGroupsWithMembers);

/**
 *
 * @swagger
 * /userGroup/{userGroupId}:
 *   get:
 *     summary: Get userGroups
 *     description: Retrieve a list of  userGroup  by id.
 *     userGroups:
 *       - userGroup
 *     responses:
 *       200:
 *         description: A list of userGroup
 * /group/{groupId}:
 *   get:
 *     summary: Get groups
 *     description: Retrieve a list of  group  by id.
 *     groups:
 *       - group
 *     responses:
 *       200:
 *         description: A list of group
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/userGroup'
 *       404:
 *         description: No userGroup type found
 *                 $ref: '#/components/schemas/group'
 *       404:
 *         description: No group type found
 */
router.get('/:id', validateRequest(getUserGroupSchema), userGroupController.getGroupByIdWithUserDetails);

/**
 * @swagger
 * /userGroup/{userGroupId}:
 *   put:
 *     summary: Update a userGroup
 *     description: Update the details of an existing userGroup  by ID.
 *     userGroups:
 *       - userGroup
 *     parameters:
 *       - in: path
 *         name:userGroupId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the userGroup   to update
 * /group/{groupId}:
 *   put:
 *     summary: Update a group
 *     description: Update the details of an existing group  by ID.
 *     groups:
 *       - group
 *     parameters:
 *       - in: path
 *         name:groupId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the group   to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUserGroup'
 *     responses:
 *       200:
 *         description: userGroup  updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: userGroup not found
 *             $ref: '#/components/schemas/Updategroup'
 *     responses:
 *       200:
 *         description: group  updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: group not found
 */
router.put('/:id', validateRequest(updateUserGroupsSchema), userGroupController.updateGroup);

/**
 * @swagger
 * /userGroup/{userGroupId}:
 *   InActive:
 *     summary: InActive a process userGroup
 *     description: InActive an existing userGroup  by ID.
 *     userGroups:
 *       - userGroup
 *     parameters:
 *       - in: path
 *         name: userGroupId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the userGroup  to InActive
 *     responses:
 *       200:
 *         description: userGroup  InActive successfully
 *       404:
 *         description: userGroup  not found
 * /group/{groupId}:
 *   InActive:
 *     summary: InActive a process group
 *     description: InActive an existing group  by ID.
 *     groups:
 *       - group
 *     parameters:
 *       - in: path
 *         name: groupId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the group  to InActive
 *     responses:
 *       200:
 *         description: group  InActive successfully
 *       404:
 *         description: group  not found
 */
router.delete('/:id', validateRequest(deleteUserGroupsSchema), userGroupController.deleteGroup);

export default router;
