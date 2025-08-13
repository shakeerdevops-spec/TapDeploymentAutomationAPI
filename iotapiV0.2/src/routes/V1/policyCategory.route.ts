import {
  createPolicyCategorySchema,
  deletePolicyCategorySchema,
  getPolicyCategoriesSchema,
  getPolicyCategorySchema,
  updatePolicyCategorySchema,
} from '@src/validators';

import { PolicyCategoryController } from '@src/controllers/V1';
import { Router } from 'express';
import { authCheck } from '@src/middlewares/authenticationMiddleware';
import { validateRequest } from '@src/middlewares';

const router = Router();
const policyCategoryController = new PolicyCategoryController();

/**
 * @swagger
 *  /policyCategory:
 *   post:
 *     summary: Create a new policyCategory
 *     description: This endpoint creates a new policyCategory.
 *     tags:
 *       - PolicyCategory
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/createPolicyCategorySchema'
 *     responses:
 *       201:
 *         description: PolicyCategory created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', validateRequest(createPolicyCategorySchema), policyCategoryController.createPolicyCategory);

/**
 * @swagger
 *  /policyCategory:
 *   post:
 *     summary: Get policyCategories list
 *     description: This endpoint Gets all policyCategories list
 *     tags:
 *       - PolicyCategories
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getPolicyCategoriesSchema'
 *     responses:
 *       201:
 *         description: PolicyCategories list fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/', authCheck, validateRequest(getPolicyCategoriesSchema), policyCategoryController.getPolicyCategories);

/**
 * @swagger
 *  /policyCategory:
 *   post:
 *     summary: Get policyCategory details by policyCategoryId
 *     description: This endpoint gets policyCategory details by policyCategoryId
 *     tags:
 *       - PolicyCategories
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getPolicyCategorySchema'
 *     responses:
 *       201:
 *         description: PolicyCategories details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:id', authCheck, validateRequest(getPolicyCategorySchema), policyCategoryController.getPolicyCategoryById);

/**
 * @swagger
 *  /policyCategory:
 *   post:
 *     summary: Update policyCategory by policyCategoryId
 *     description: This endpoint updates policyCategory details by policyCategoryId
 *     tags:
 *       - PolicyCategory
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updatePolicyCategorySchema'
 *     responses:
 *       201:
 *         description: PolicyCategory updated successfully
 *       400:
 *         description: Invalid input
 */
router.put(
  '/:id',
  authCheck,
  validateRequest(updatePolicyCategorySchema),
  policyCategoryController.updatePolicyCategory,
);

/**
 * @swagger
 *  /policyCategory:
 *   post:
 *     summary: Delete policyCategory by policyCategoryId
 *     description: This endpoint deletes policyCategory by policyCategoryId
 *     tags:
 *       - PolicyCategory
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/deletePolicyCategorySchema'
 *     responses:
 *       201:
 *         description: PolicyCategory deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete(
  '/:id',
  authCheck,
  validateRequest(deletePolicyCategorySchema),
  policyCategoryController.deletePolicyCategory,
);

export default router;
