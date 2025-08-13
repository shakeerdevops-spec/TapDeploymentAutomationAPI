import { HttpStatusCodes, MACHINE_RESPONSE_MESSAGES } from '@src/constants';
import { Request, Response } from 'express';

import { BaseController } from './base.controller';
import Logger from '@src/common/logger/logger';
import { MachineService } from '@src/services';

class MachineController extends BaseController {
  private machineService: MachineService;
  constructor(machineService: MachineService = new MachineService()) {
    super();
    this.machineService = machineService;
  }
  createMachine = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('Machine - controller - createMachine');
      const machine = await this.machineService.createMachine(req.body);

      this.handleCreated(res, machine, MACHINE_RESPONSE_MESSAGES.CREATE_SUCCESS);
    } catch (error) {
      this.handleError(res, 500, MACHINE_RESPONSE_MESSAGES.ERROR);
    }
  };

  getMachine = async (_req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('Machine - controller - getMachine');
      const machine = await this.machineService.getMachine();
      this.handleSuccess(res, machine);
    } catch (error) {
      this.handleError(res, 500, MACHINE_RESPONSE_MESSAGES.ERROR);
    }
  };
  getMachineById = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('Machine - controller - getMachineById');
      const Machine = await this.machineService.getMachineById(req.params.id);
      if (Machine) {
        this.handleSuccess(res, Machine);
      } else {
        this.handleNotFound(res, MACHINE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, MACHINE_RESPONSE_MESSAGES.ERROR);
    }
  };
  updateMachine = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('Machine - controller - updateMachine');
      const Machine = await this.machineService.updateMachine(req.params.id, req.body);
      if (Machine) {
        this.handleCreated(res, Machine, MACHINE_RESPONSE_MESSAGES.UPDATE_SUCCESS);
      } else {
        this.handleNotFound(res, MACHINE_RESPONSE_MESSAGES.NOT_FOUND);
      }
    } catch (error) {
      this.handleError(res, 500, MACHINE_RESPONSE_MESSAGES.ERROR);
    }
  };

  deleteMachine = async (req: Request, res: Response): Promise<void> => {
    try {
      Logger.info('Machine - controller - deleteMachine');
      const Machine = await this.machineService.deleteMachine(req.params.id);
      if (Machine) {
        this.handleSuccess(res, req.params.id, HttpStatusCodes.OK, MACHINE_RESPONSE_MESSAGES.DELETE_SUCCESS);
      } else {
        res.status(HttpStatusCodes.NOT_FOUND).json({ message: MACHINE_RESPONSE_MESSAGES.NOT_FOUND });
      }
    } catch (error) {
      this.handleError(res, 500, MACHINE_RESPONSE_MESSAGES.ERROR);
    }
  };
}

export default MachineController;
