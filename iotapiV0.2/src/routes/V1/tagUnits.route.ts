import {
  createTagUnitsSchema,
  deleteTagUnitsSchema,
  getTagUnitsSchema,
  getTagsUnitsSchema,
  updateTagUnitsSchema,
} from '@src/validators';

import { Router } from 'express';
import { TagUnitsController } from '@src/controllers/V1';
import { validateRequest } from '@src/middlewares';

const router = Router();
const tagUnitsController = new TagUnitsController();

/**
 * @swagger
 * /tagUnits:
 *   post:
 *     summary: Create a new tagUnits
 *     description: This endpoint creates a new tagUnits.
 *     tags:
 *       - tagUnits
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TagUnits'
 *     responses:
 *       201:
 *         description: Process Tag Units created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createTagUnitsSchema), tagUnitsController.createTagUnits);

/**
 *
 * @swagger
 * /tagUnits:
 *   get:
 *     summary: Get tag Unitss
 *     description: Retrieve a list of all tag Unitss.
 *     tags:
 *       - Tag Unitss
 *     responses:
 *       200:
 *         description: A list of tag Unitss
 *         content:
 *           application/json:
 *             schema:
 *               Units: array
 *               items:
 *                 $ref: '#/components/schemas/tagUnits'
 *       404:
 *         description: No process Tag Units found
 */
router.get('/', validateRequest(getTagsUnitsSchema), tagUnitsController.getTagUnits);

/**
 *
 * @swagger
 * /tagUnits/{tagId}:
 *   get:
 *     summary: Get tag Unitss
 *     description: Retrieve a list of  tag Unitss by id.
 *     tags:
 *       - Tag Units
 *     responses:
 *       200:
 *         description: A list of tag Unitss
 *         content:
 *           application/json:
 *             schema:
 *               Units: array
 *               items:
 *                 $ref: '#/components/schemas/tagUnits'
 *       404:
 *         description: No tag Units found
 */
router.get('/:id', validateRequest(getTagUnitsSchema), tagUnitsController.getTagUnitsById);

/**
 * @swagger
 * /tagUnits/{tagId}:
 *   put:
 *     summary: Update a tag Units
 *     description: Update the details of an existing tag Units by ID.
 *     tags:
 *       - Tag Units
 *     parameters:
 *       - in: path
 *         name:tagId
 *         schema:
 *           Units: integer
 *         required: true
 *         description: The ID of the tag Units  to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateTagUnits'
 *     responses:
 *       200:
 *         description: Tag Units updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Tag Units not found
 */
router.put('/:id', validateRequest(updateTagUnitsSchema), tagUnitsController.updateTagUnits);

/**
 * @swagger
 * /tagUnits/{tagId}:
 *   InActive:
 *     summary: InActive a process tag Units
 *     description: InActive an existing tag Units by ID.
 *     tags:
 *       - tag Units
 *     parameters:
 *       - in: path
 *         name: tagId
 *         schema:
 *           Units: integer
 *         required: true
 *         description: The ID of the tag Units to InActive
 *     responses:
 *       200:
 *         description: tag Units InActive successfully
 *       404:
 *         description: tag Units not found
 */
router.delete('/:id', validateRequest(deleteTagUnitsSchema), tagUnitsController.deleteTagUnits);

export default router;
