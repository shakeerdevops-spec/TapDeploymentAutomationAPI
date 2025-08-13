import {
  createPermissionSchema,
  deletePermissionSchema,
  getPermissionSchema,
  getPermissionsSchema,
  updatePermissionSchema,
} from '@src/validators';

import { PermissionController } from '@src/controllers/V1';
import { Router } from 'express';
import { authCheck } from '@src/middlewares/authenticationMiddleware';
import { validateRequest } from '@src/middlewares';

const router = Router();
const permissionController = new PermissionController();
/**
 * @swagger
 *  /permission:
 *   post:
 *     summary: Create a new permission
 *     description: This endpoint creates a new permission.
 *     tags:
 *       - Permissions
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/createPermissionSchema'
 *     responses:
 *       201:
 *         description: Permission created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createPermissionSchema), permissionController.createPermission);
/**
 * @swagger
 *  /permission:
 *   post:
 *     summary: Get permissions list
 *     description: This endpoint Gets all permissions list
 *     tags:
 *       - Permissions
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getPermissionsSchema'
 *     responses:
 *       201:
 *         description: Permissions list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/', authCheck, validateRequest(getPermissionsSchema), permissionController.getPermissions);
/**
 * @swagger
 *  /permission:
 *   post:
 *     summary: Get permission details by permissionId
 *     description: This endpoint gets permission details by permissionId
 *     tags:
 *       - Permissions
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getPermissionSchema'
 *     responses:
 *       201:
 *         description: Permissions details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:permissionId', authCheck, validateRequest(getPermissionSchema), permissionController.getPermissionById);
/**
 * @swagger
 *  /permission:
 *   post:
 *     summary: Update permission by permissionId
 *     description: This endpoint updates permission details by permissionId
 *     tags:
 *       - Permissions
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updatePermissionSchema'
 *     responses:
 *       201:
 *         description: Permission updated successfully
 *       400:
 *         description: Invalid input
 */
router.put('/:permissionId', authCheck, validateRequest(updatePermissionSchema), permissionController.updatePermission);
/**
 * @swagger
 *  /permission:
 *   post:
 *     summary: Delete permission by permissionId
 *     description: This endpoint deletes permission by permissionId
 *     tags:
 *       - Permissions
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/deletePermissionSchema'
 *     responses:
 *       201:
 *         description: Permission deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete(
  '/:permissionId',
  authCheck,
  validateRequest(deletePermissionSchema),
  permissionController.deletePermission,
);
export default router;
