import { CreateRegisterTypeDto, UpdateRegisterTypeDto } from '@src/validators';

import { IRegisterType } from '@src/interfaces';
import Logger from '@src/common/logger/logger';
import { RegisterTypeRepository } from '@src/repositories';
import { Request } from 'express';
import { STATUSES } from '@src/constants';

class RegisterTypeService {
  private registerTypeRepository: RegisterTypeRepository;

  constructor(registerTypeRepository: RegisterTypeRepository = new RegisterTypeRepository()) {
    this.registerTypeRepository = registerTypeRepository;
  }

  public async createRegisterType(req: Request): Promise<IRegisterType> {
    Logger.info('RegisterType - service - createRegisterType');
    const tagTypeData: CreateRegisterTypeDto = req.body;
    return this.registerTypeRepository.create(tagTypeData);
  }

  public async getRegisterTypes(): Promise<IRegisterType[]> {
    Logger.info('RegisterType - service - getRegisterTypes');
    const result = await this.registerTypeRepository.find({ status: STATUSES.ACTIVE });
    return result;
  }

  public async updateRegisterType(req: Request): Promise<IRegisterType | null> {
    Logger.info('RegisterType - service - updateRegisterType');
    const tagTypeId = req.params.id;
    const updateData: UpdateRegisterTypeDto = req.body;
    return this.registerTypeRepository.updateOne(tagTypeId, updateData);
  }

  public async deleteRegisterType(req: Request): Promise<IRegisterType | null> {
    Logger.info('RegisterType - service - deleteRegisterType');
    const tagTypeId = req.params.id;
    return this.registerTypeRepository.updateOne(tagTypeId, { status: STATUSES.INACTIVE });
  }
}

export default RegisterTypeService;
