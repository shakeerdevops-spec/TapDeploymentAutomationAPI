import { getRolePermissionSchema, getRolePermissionsSchema, updateRolePermissionSchema } from '@src/validators';

import { RolePermissionController } from '@src/controllers/V1';
import { Router } from 'express';
import { validateRequest } from '@src/middlewares';

const router = Router();
const rolePermissionController = new RolePermissionController();

/**
 * @swagger
 *  /rolePermission:
 *   post:
 *     summary: Get rolePermissions list
 *     description: This endpoint Gets all rolePermissions list
 *     tags:
 *       - RolePermissions
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getRolePermissionsSchema'
 *     responses:
 *       201:
 *         description: RolePermissions list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:id', validateRequest(getRolePermissionsSchema), rolePermissionController.getPermissionsForRole);

/**
 * @swagger
 *  /rolePermission:
 *   post:
 *     summary: Get rolePermission details by id
 *     description: This endpoint gets rolePermission details by id
 *     tags:
 *       - RolePermissions
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getRolePermissionSchema'
 *     responses:
 *       201:
 *         description: RolePermissions details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:id', validateRequest(getRolePermissionSchema), rolePermissionController.getRolePermissionById);

/**
 * @swagger
 *  /rolePermission:
 *   post:
 *     summary: Update rolePermission by id
 *     description: This endpoint updates rolePermission details by id
 *     tags:
 *       - RolePermissions
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updateRolePermissionSchema'
 *     responses:
 *       201:
 *         description: RolePermission updated successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(updateRolePermissionSchema), rolePermissionController.updateRolePermission);

export default router;
