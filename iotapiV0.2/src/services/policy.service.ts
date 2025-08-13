import { CreatePolicyDto, GetPoliciesDto, UpdatePolicyDto } from '@src/validators';
import { POLICY_CODES, STATUSES } from '@src/constants';
import { PolicyRepository, UserRepository } from '@src/repositories';

import { IPolicy } from '@src/interfaces';
import { IUserDocument } from '@src/models/user.model';
import { Request } from 'express';

class PolicyService {
  private policyRepository: PolicyRepository;
  private userRepository: UserRepository;

  constructor(
    policyRepository: PolicyRepository = new PolicyRepository(),
    userRepository: UserRepository = new UserRepository(),
  ) {
    this.policyRepository = policyRepository;
    this.userRepository = userRepository;
  }

  public async createPolicy(data: CreatePolicyDto): Promise<IPolicy> {
    return this.policyRepository.create(data);
  }

  public async getPolicies(req: Request): Promise<IPolicy[]> {
    const { clientId } = req.user as unknown as IUserDocument;
    const reqQuery = req.query as unknown as GetPoliciesDto;
    if (clientId) {
      reqQuery.clientId = clientId as unknown as string;
    }
    reqQuery.status = reqQuery.status || STATUSES.ACTIVE;
    return this.policyRepository.find(reqQuery);
  }

  public async getPassphrasesPolicyByUser(userId: string): Promise<IPolicy[]> {
    const user = await this.userRepository.findById(userId);
    const reqQuery: GetPoliciesDto = { status: STATUSES.ACTIVE, code: POLICY_CODES.PASSPHRASES };
    if (user) {
      reqQuery.clientId = user.clientId as unknown as string;
    }
    return this.policyRepository.find(reqQuery);
  }

  public async getPolicyById(id: string): Promise<IPolicy | null> {
    return this.policyRepository.findById(id);
  }

  public async updatePolicy(id: string, updateData: UpdatePolicyDto): Promise<IPolicy | null> {
    return this.policyRepository.update(id, updateData);
  }

  public async deletePolicy(id: string): Promise<IPolicy | null> {
    return this.policyRepository.update(id, { status: STATUSES.INACTIVE });
  }
}

export default PolicyService;
