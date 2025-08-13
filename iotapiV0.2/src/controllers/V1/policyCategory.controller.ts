import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { HttpStatusCodes } from '@src/constants';
import { POLICY_CATEGORY_RESPONSE_MESSAGES } from '@src/constants';
import { PolicyCategoryService } from '@src/services';

class PolicyCategoryController extends BaseController {
  private policyCategoryService: PolicyCategoryService;

  constructor(policyCategoryService: PolicyCategoryService = new PolicyCategoryService()) {
    super();
    this.policyCategoryService = policyCategoryService;
  }

  createPolicyCategory = async (req: Request, res: Response): Promise<void> => {
    try {
      const policyCategory = await this.policyCategoryService.createPolicyCategory(req.body);
      this.handleCreated(res, policyCategory, POLICY_CATEGORY_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, POLICY_CATEGORY_RESPONSE_MESSAGES.ERROR);
    }
  };

  getPolicyCategories = async (_req: Request, res: Response): Promise<void> => {
    try {
      const policyCategories = await this.policyCategoryService.getPolicyCategories();
      this.handleSuccess(res, policyCategories);
    } catch (error) {
      this.handleError(res, 500, POLICY_CATEGORY_RESPONSE_MESSAGES.ERROR);
    }
  };

  getPolicyCategoryById = async (req: Request, res: Response): Promise<void> => {
    try {
      const policyCategory = await this.policyCategoryService.getPolicyCategoryById(req.params?.id);
      if (policyCategory) {
        this.handleSuccess(res, policyCategory);
      } else {
        this.handleNotFound(res, POLICY_CATEGORY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, POLICY_CATEGORY_RESPONSE_MESSAGES.ERROR);
    }
  };

  updatePolicyCategory = async (req: Request, res: Response): Promise<void> => {
    try {
      const policyCategory = await this.policyCategoryService.updatePolicyCategory(req.params?.id, req.body);
      if (policyCategory) {
        this.handleCreated(res, policyCategory, POLICY_CATEGORY_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, POLICY_CATEGORY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, POLICY_CATEGORY_RESPONSE_MESSAGES.ERROR);
    }
  };

  deletePolicyCategory = async (req: Request, res: Response): Promise<void> => {
    try {
      const policyCategory = await this.policyCategoryService.deletePolicyCategory(req.params?.id);
      if (policyCategory) {
        this.handleSuccess(res, null, HttpStatusCodes.OK, POLICY_CATEGORY_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleNotFound(res, POLICY_CATEGORY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, POLICY_CATEGORY_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default PolicyCategoryController;
