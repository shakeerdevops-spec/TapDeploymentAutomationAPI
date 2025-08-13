import {
  createModuleSchema,
  deleteModuleSchema,
  getModuleSchema,
  getModulesByRoleSchema,
  getModulesSchema,
  updateModuleSchema,
} from '@src/validators';

import { ModuleController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const moduleController = new ModuleController();
/**
 * @swagger
 *  /module:
 *   post:
 *     summary: Create a new module
 *     description: This endpoint creates a new module.
 *     tags:
 *       - Modules
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/createModuleSchema'
 *     responses:
 *       201:
 *         description: Module created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createModuleSchema), moduleController.createModule);

/**
 * @swagger
 *  /module:
 *   post:
 *     summary: Get modules list
 *     description: This endpoint Gets all modules list
 *     tags:
 *       - Modules
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getModulesSchema'
 *     responses:
 *       201:
 *         description: Modules list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/', validateRequest(getModulesSchema), moduleController.getModules);

/**
 * @swagger
 *  /module:
 *   post:
 *     summary: Get modules with permissions for role
 *     description: This endpoint Gets all modules with permissions for role
 *     tags:
 *       - Modules
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getModulesSchema'
 *     responses:
 *       201:
 *         description: Role-Module-Permissions fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/byRole/:id', validateRequest(getModulesByRoleSchema), moduleController.getRoleModulePermissions);

/**
 * @swagger
 *  /module:
 *   post:
 *     summary: Get module details by moduleId
 *     description: This endpoint gets module details by moduleId
 *     tags:
 *       - Modules
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getModuleSchema'
 *     responses:
 *       201:
 *         description: Modules details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:moduleId', validateRequest(getModuleSchema), moduleController.getModuleById);

/**
 * @swagger
 *  /module:
 *   post:
 *     summary: Update module by moduleId
 *     description: This endpoint updates module details by moduleId
 *     tags:
 *       - Modules
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updateModuleSchema'
 *     responses:
 *       201:
 *         description: Module updated successfully
 *       400:
 *         description: Invalid input
 */
router.put('/:moduleId', validateRequest(updateModuleSchema), moduleController.updateModule);

/**
 * @swagger
 *  /module:
 *   post:
 *     summary: Delete module by moduleId
 *     description: This endpoint deletes module by moduleId
 *     tags:
 *       - Modules
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/deleteModuleSchema'
 *     responses:
 *       201:
 *         description: Module deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/:moduleId', validateRequest(deleteModuleSchema), moduleController.deleteModule);

export default router;
