import { MqttController, TagController } from '@src/controllers/V1';
import {
  createTagSchema,
  deleteTagSchema,
  getTagSchema,
  getTagsSchema,
  getUnassignedTagsSchema,
  updateTagSchema,
  writeTagDataSchema,
} from '@src/validators';

import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const tagController = new TagController();
const mqttController = new MqttController();

/**
 * @swagger
 * /tag:
 *   post:
 *     summary: Create a new tag
 *     description: This endpoint creates a new tag.
 *     tags:
 *       - tag
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Tag'
 *     responses:
 *       201:
 *         description: Process Tag  created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createTagSchema), tagController.createTag);

/**
 *
 * @swagger
 * /tag:
 *   get:
 *     summary: Get tags
 *     description: Retrieve a list of all tags.
 *     tags:
 *       - Tags
 *     responses:
 *       200:
 *         description: A list of tags
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/tag'
 *       404:
 *         description: No process Tag  found
 */
router.get('/', validateRequest(getTagsSchema), tagController.getTag);

/**
 *
 * @swagger
 * /tag:
 *   get:
 *     summary: Get unassigned tags
 *     description: Retrieve a list of unassigned tags.
 *     tags:
 *       - Tags
 *     responses:
 *       200:
 *         description: A list of unassigned tags
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/tag'
 *       404:
 *         description: No process Tag  found
 */
router.get('/unassigned', validateRequest(getUnassignedTagsSchema), tagController.getUnassignedTags);

/**
 *
 * @swagger
 * /tag/{tagId}:
 *   get:
 *     summary: Get tags
 *     description: Retrieve a list of  tag  by id.
 *     tags:
 *       - Tag
 *     responses:
 *       200:
 *         description: A list of tag
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/tag'
 *       404:
 *         description: No tag type found
 */
router.get('/:id', validateRequest(getTagSchema), tagController.getTagById);

/**
 * @swagger
 * /tag/{tagId}:
 *   put:
 *     summary: Update a tag
 *     description: Update the details of an existing tag  by ID.
 *     tags:
 *       - Tag
 *     parameters:
 *       - in: path
 *         name:tagId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the tag   to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateTag'
 *     responses:
 *       200:
 *         description: Tag  updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Tag not found
 */
router.put('/:id', validateRequest(updateTagSchema), tagController.updateTag);

/**
 * @swagger
 * /tag/{tagId}:
 *   InActive:
 *     summary: InActive a process tag
 *     description: InActive an existing tag  by ID.
 *     tags:
 *       - tag
 *     parameters:
 *       - in: path
 *         name: tagId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the tag  to InActive
 *     responses:
 *       200:
 *         description: tag  InActive successfully
 *       404:
 *         description: tag  not found
 */
router.delete('/:id', validateRequest(deleteTagSchema), tagController.deleteTag);

/**
 * @swagger
 * /tag/{tagId}:
 *   InActive:
 *     summary: InActive a process tag
 *     description: InActive an existing tag  by ID.
 *     tags:
 *       - tag
 *     parameters:
 *       - in: path
 *         name: tagId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the tag  to InActive
 *     responses:
 *       200:
 *         description: tag  InActive successfully
 *       404:
 *         description: tag  not found
 */
router.post('/write-tag', validateRequest(writeTagDataSchema), mqttController.writeTagData);

export default router;
