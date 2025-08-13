import { createRoleSchema, deleteRoleSchema, getRoleSchema, getRolesSchema, updateRoleSchema } from '@src/validators';

import { RoleController } from '@src/controllers/V1';
import { Router } from 'express';
import { authCheck } from '@src/middlewares/authenticationMiddleware';
import { validateRequest } from '@src/middlewares';

const router = Router();
const roleController = new RoleController();

/**
 * @swagger
 *  /role:
 *   post:
 *     summary: Create a new role
 *     description: This endpoint creates a new role.
 *     tags:
 *       - Roles
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/createRoleSchema'
 *     responses:
 *       201:
 *         description: Role created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createRoleSchema), roleController.createRole);

/**
 * @swagger
 *  /role:
 *   post:
 *     summary: Get roles list
 *     description: This endpoint Gets all roles list
 *     tags:
 *       - Roles
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getRolesSchema'
 *     responses:
 *       201:
 *         description: Roles list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/', authCheck, validateRequest(getRolesSchema), roleController.getRoles);

/**
 * @swagger
 *  /role:
 *   post:
 *     summary: Get role details by roleId
 *     description: This endpoint gets role details by roleId
 *     tags:
 *       - Roles
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getRoleSchema'
 *     responses:
 *       201:
 *         description: Roles details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:roleId', validateRequest(getRoleSchema), roleController.getRoleById);

/**
 * @swagger
 *  /role:
 *   post:
 *     summary: Update role by roleId
 *     description: This endpoint updates role details by roleId
 *     tags:
 *       - Roles
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updateRoleSchema'
 *     responses:
 *       201:
 *         description: Role updated successfully
 *       400:
 *         description: Invalid input
 */
router.put('/:roleId', validateRequest(updateRoleSchema), roleController.updateRole);

/**
 * @swagger
 *  /role:
 *   post:
 *     summary: Delete role by roleId
 *     description: This endpoint deletes role by roleId
 *     tags:
 *       - Roles
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/deleteRoleSchema'
 *     responses:
 *       201:
 *         description: Role deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/:roleId', validateRequest(deleteRoleSchema), roleController.deleteRole);

export default router;
