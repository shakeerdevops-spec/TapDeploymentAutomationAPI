import {
  createTagGroupsSchema,
  deleteTagGroupsSchema,
  getTagGroupSchema,
  getTagGroupsSchema,
  updateTagGroupsSchema,
} from '@src/validators';

import { Router } from 'express';
import { TagGroupController } from '@src/controllers/V1';
import { validateRequest } from '@src/middlewares';

const router = Router();
const tagGroupController = new TagGroupController();

/**
 * @swagger
 * /tagGroup:
 *   post:
 *     summary: Create a new tagGroup
 *     description: This endpoint creates a new tagGroup.
 *     tagGroups:
 *       - tagGroup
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
 *             $ref: '#/components/schemas/tagGroup'
 *     responses:
 *       201:
 *         description: Process tagGroup  created successfully
 *             $ref: '#/components/schemas/group'
 *     responses:
 *       201:
 *         description: Process group  created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createTagGroupsSchema), tagGroupController.createTagGroup);

/**
 *
 * @swagger
 * /tagGroup:
 *   get:
 *     summary: Get tagGroups
 *     description: Retrieve a list of all tagGroups.
 *     tagGroups:
 *       - tagGroups
 *     responses:
 *       200:
 *         description: A list of tagGroups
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
 *                 $ref: '#/components/schemas/tagGroup'
 *       404:
 *         description: No process tagGroup  found
 *                 $ref: '#/components/schemas/group'
 *       404:
 *         description: No process group  found
 */
router.get('/', validateRequest(getTagGroupsSchema), tagGroupController.getTagGroupsWithTags);

/**
 *
 * @swagger
 * /tagGroup/{tagGroupId}:
 *   get:
 *     summary: Get tagGroups
 *     description: Retrieve a list of  tagGroup  by id.
 *     tagGroups:
 *       - tagGroup
 *     responses:
 *       200:
 *         description: A list of tagGroup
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
 *                 $ref: '#/components/schemas/tagGroup'
 *       404:
 *         description: No tagGroup type found
 *                 $ref: '#/components/schemas/group'
 *       404:
 *         description: No group type found
 */
router.get('/:id', validateRequest(getTagGroupSchema), tagGroupController.getTagGroupByIdWithTagDetails);

/**
 * @swagger
 * /tagGroup/{tagGroupId}:
 *   put:
 *     summary: Update a tagGroup
 *     description: Update the details of an existing tagGroup  by ID.
 *     tagGroups:
 *       - tagGroup
 *     parameters:
 *       - in: path
 *         name:tagGroupId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the tagGroup   to update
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
 *             $ref: '#/components/schemas/UpdatetagGroup'
 *     responses:
 *       200:
 *         description: tagGroup  updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: tagGroup not found
 *             $ref: '#/components/schemas/Updategroup'
 *     responses:
 *       200:
 *         description: group  updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: group not found
 */
router.put('/:id', validateRequest(updateTagGroupsSchema), tagGroupController.updateTagGroup);

/**
 * @swagger
 * /tagGroup/{tagGroupId}:
 *   InActive:
 *     summary: InActive a process tagGroup
 *     description: InActive an existing tagGroup  by ID.
 *     tagGroups:
 *       - tagGroup
 *     parameters:
 *       - in: path
 *         name: tagGroupId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the tagGroup  to InActive
 *     responses:
 *       200:
 *         description: tagGroup  InActive successfully
 *       404:
 *         description: tagGroup  not found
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
router.delete('/:id', validateRequest(deleteTagGroupsSchema), tagGroupController.deleteTagGroup);

export default router;
