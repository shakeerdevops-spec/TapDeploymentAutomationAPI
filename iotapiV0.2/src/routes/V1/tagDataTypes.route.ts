import {
  createTagDataTypesSchema,
  deleteTagDataTypesSchema,
  getTagDataTypeSchema,
  updateTagDataTypesSchema,
} from '@src/validators';

import { Router } from 'express';
import { TagDataTypesController } from '@src/controllers/V1';
import { validateRequest } from '@src/middlewares';

const router = Router();
const tagDataTypesController = new TagDataTypesController();
/**
 * @swagger
 * /tagDataTypes:
 *   post:
 *     summary: Create a new tagDataTypes
 *     description: This endpoint creates a new tagDataTypes.
 *     tags:
 *       - tagDataTypes
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateTagDataType'
 *     responses:
 *       201:
 *         description: tagDataTypes created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createTagDataTypesSchema), tagDataTypesController.createTagDataType);

/**
 *
 * @swagger
 * /communicationProtocol:
 *   get:
 *     summary: Get tagDataTypes
 *     description: Retrieve a list of all tagDataTypes.
 *     tags:
 *       - tagDataTypes
 *     responses:
 *       200:
 *         description: A list of tagDataTypes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TagDataType'
 *       404:
 *         description: No tagDataTypes found
 */
router.get('/', tagDataTypesController.getTagDataType);

/**
 *
 * @swagger
 * /tagDataTypes/{TagDataTypeId}:
 *   get:
 *     summary: Get tagDataTypes
 *     description: Retrieve a list of  tagDataTypes by id.
 *     tags:
 *       - tagDataTypes
 *     responses:
 *       200:
 *         description: A list of tagDataTypes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TagDataTypes'
 *       404:
 *         description: No tagDataTypes found
 */
router.get('/:id', validateRequest(getTagDataTypeSchema), tagDataTypesController.getTagDataTypeById);

/**
 * @swagger
 * /tagDataTypes/{TagDataTypeId}:
 *   put:
 *     summary: Update a tagDataTypes
 *     description: Update the details of an existing tagDataTypes by ID.
 *     tags:
 *       - tagDataTypes
 *     parameters:
 *       - in: path
 *         name: protocolId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the tagDataTypes to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateTagDataType'
 *     responses:
 *       200:
 *         description: tagDataTypes updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: tagDataTypes not found
 */
router.put('/:id', validateRequest(updateTagDataTypesSchema), tagDataTypesController.updateTagDataType);

/**
 * @swagger
 * /tagDataTypes/{TagDataTypeId}:
 *   InActive:
 *     summary: InActive a tagDataTypes
 *     description: InActive an existing tagDataTypes by ID.
 *     tags:
 *       - tagDataTypes
 *     parameters:
 *       - in: path
 *         name: protocolId
 *         schema:
 *           type: integer
 *         required: true
 *         description: The ID of the tagDataTypes to InActive
 *     responses:
 *       200:
 *         description: tagDataTypes InActive successfully
 *       404:
 *         description: tagDataTypes not found
 */
router.delete('/:id', validateRequest(deleteTagDataTypesSchema), tagDataTypesController.deleteTagDataType);

export default router;
