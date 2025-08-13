import { CreatePolicyCategoryDto } from '@src/validators';
import { IPolicyCategory } from '@src/interfaces';
import { PolicyCategoryRepository } from '@src/repositories';
import { STATUSES } from '@src/constants';

class PolicyCategoryService {
  private policyCategoryRepository: PolicyCategoryRepository;

  constructor(policyCategoryRepository: PolicyCategoryRepository = new PolicyCategoryRepository()) {
    this.policyCategoryRepository = policyCategoryRepository;
  }

  public async createPolicyCategory(policyCategoryData: CreatePolicyCategoryDto): Promise<IPolicyCategory> {
    return this.policyCategoryRepository.create(policyCategoryData);
  }

  public async getPolicyCategories(): Promise<IPolicyCategory[]> {
    return this.policyCategoryRepository.find({ status: STATUSES.ACTIVE });
  }

  public async getPolicyCategoryById(id: string): Promise<IPolicyCategory | null> {
    return this.policyCategoryRepository.findById(id);
  }

  public async updatePolicyCategory(id: string, updateData: Partial<IPolicyCategory>): Promise<IPolicyCategory | null> {
    return this.policyCategoryRepository.update(id, updateData);
  }

  public async deletePolicyCategory(id: string): Promise<IPolicyCategory | null> {
    return this.policyCategoryRepository.update(id, { status: STATUSES.INACTIVE });
  }
}

export default PolicyCategoryService;
