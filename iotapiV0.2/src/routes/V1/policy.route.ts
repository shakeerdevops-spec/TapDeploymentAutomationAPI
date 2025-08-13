import {
  createPolicySchema,
  deletePolicySchema,
  getPoliciesSchema,
  getPolicySchema,
  updatePolicySchema,
} from '@src/validators';

import { PolicyController } from '@src/controllers/V1';
import { Router } from 'express';
import { authCheck } from '@src/middlewares/authenticationMiddleware';
import { validateRequest } from '@src/middlewares';

const router = Router();
const policyController = new PolicyController();

/**
 * @swagger
 *  /policy:
 *   post:
 *     summary: Create a new policy
 *     description: This endpoint creates a new policy.
 *     tags:
 *       - Policy
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/createPolicySchema'
 *     responses:
 *       201:
 *         description: Policy created successfully
 *       400:
 *         description: Invalid input
 */
router.post('/', authCheck, validateRequest(createPolicySchema), policyController.createPolicy);

/**
 * @swagger
 *  /policy:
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
router.get('/', authCheck, validateRequest(getPoliciesSchema), policyController.getPolicies);

/**
 * @swagger
 *  /policy:
 *   post:
 *     summary: Get policy details by policyId
 *     description: This endpoint gets policy details by policyId
 *     tags:
 *       - PolicyCategories
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getPolicySchema'
 *     responses:
 *       201:
 *         description: PolicyCategories details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/passphrase/:id', validateRequest(getPolicySchema), policyController.getPassphrasesPolicyByUser);

/**
 * @swagger
 *  /policy:
 *   post:
 *     summary: Get policy details by policyId
 *     description: This endpoint gets policy details by policyId
 *     tags:
 *       - PolicyCategories
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/getPolicySchema'
 *     responses:
 *       201:
 *         description: PolicyCategories details fetched successfully
 *       400:
 *         description: Invalid input
 */
router.get('/:id', authCheck, validateRequest(getPolicySchema), policyController.getPolicyById);

/**
 * @swagger
 *  /policy:
 *   post:
 *     summary: Update policy by policyId
 *     description: This endpoint updates policy details by policyId
 *     tags:
 *       - Policy
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/updatePolicySchema'
 *     responses:
 *       201:
 *         description: Policy updated successfully
 *       400:
 *         description: Invalid input
 */
router.put('/:id', authCheck, validateRequest(updatePolicySchema), policyController.updatePolicy);

/**
 * @swagger
 *  /policy:
 *   post:
 *     summary: Delete policy by policyId
 *     description: This endpoint deletes policy by policyId
 *     tags:
 *       - Policy
 *     requestParams:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/src/validators/deletePolicySchema'
 *     responses:
 *       201:
 *         description: Policy deleted successfully
 *       400:
 *         description: Invalid input
 */
router.delete('/:id', authCheck, validateRequest(deletePolicySchema), policyController.deletePolicy);

export default router;
