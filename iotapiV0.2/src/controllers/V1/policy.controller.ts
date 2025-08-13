import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import { HttpStatusCodes } from '@src/constants';
import { POLICY_RESPONSE_MESSAGES } from '@src/constants';
import { PolicyService } from '@src/services';

class PolicyController extends BaseController {
  private policyService: PolicyService;

  constructor(policyService: PolicyService = new PolicyService()) {
    super();
    this.policyService = policyService;
  }

  createPolicy = async (req: Request, res: Response): Promise<void> => {
    try {
      const policy = await this.policyService.createPolicy(req.body);
      this.handleCreated(res, policy, POLICY_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, POLICY_RESPONSE_MESSAGES.ERROR);
    }
  };

  getPolicies = async (req: Request, res: Response): Promise<void> => {
    try {
      const policies = await this.policyService.getPolicies(req);
      this.handleSuccess(res, policies);
    } catch (error) {
      this.handleError(res, 500, POLICY_RESPONSE_MESSAGES.ERROR);
    }
  };

  getPassphrasesPolicyByUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const policy = await this.policyService.getPassphrasesPolicyByUser(req.params?.id);
      if (policy) {
        this.handleSuccess(res, policy);
      } else {
        this.handleNotFound(res, POLICY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, POLICY_RESPONSE_MESSAGES.ERROR);
    }
  };

  getPolicyById = async (req: Request, res: Response): Promise<void> => {
    try {
      const policy = await this.policyService.getPolicyById(req.params?.id);
      if (policy) {
        this.handleSuccess(res, policy);
      } else {
        this.handleNotFound(res, POLICY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, POLICY_RESPONSE_MESSAGES.ERROR);
    }
  };

  updatePolicy = async (req: Request, res: Response): Promise<void> => {
    try {
      const policy = await this.policyService.updatePolicy(req.params?.id, req.body);
      if (policy) {
        this.handleCreated(res, policy, POLICY_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, POLICY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, POLICY_RESPONSE_MESSAGES.ERROR);
    }
  };

  deletePolicy = async (req: Request, res: Response): Promise<void> => {
    try {
      const policy = await this.policyService.deletePolicy(req.params?.id);
      if (policy) {
        this.handleSuccess(res, null, HttpStatusCodes.OK, POLICY_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        this.handleNotFound(res, POLICY_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, POLICY_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default PolicyController;
