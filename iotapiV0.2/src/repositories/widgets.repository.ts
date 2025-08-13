import { CreateWidgetDto, GetWidgetsDataDto } from '@src/validators';

import { WidgetModal } from '@src/models';
import { IWidgetDocument } from '@src/models/widgets.modal';
import Logger from '@src/common/logger/logger';

class widgetsRepository {
  public async createWidgets(data: CreateWidgetDto[]): Promise<IWidgetDocument[]> {
    Logger.info('Widgets - repositories - createWidgets');

    return WidgetModal.insertMany(data) as unknown as IWidgetDocument[];
  }

  public async find(query: GetWidgetsDataDto): Promise<IWidgetDocument[]> {
    Logger.info('Widgets - repositories - find');

    return WidgetModal.find(query).exec();
  }

  public async findById(id: string): Promise<IWidgetDocument | null> {
    Logger.info('Widgets - repositories - findById');

    return WidgetModal.findById(id).exec();
  }

  public async findOne(query: object): Promise<IWidgetDocument | null> {
    Logger.info('Widgets - repositories - findOne');

    return WidgetModal.findOne(query).exec();
  }
  public async bulkWrite(operations: any[], ordered = false): Promise<any> {
    Logger.info('Widgets - repositories - bulkWrite');
    return WidgetModal.bulkWrite(operations, { ordered });
  }
}

export default widgetsRepository;
