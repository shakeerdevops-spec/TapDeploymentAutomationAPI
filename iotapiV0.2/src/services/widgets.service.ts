import { CreateAndUpdateDTO, CreateWidgetDto, GetWidgetsDataDto } from '@src/validators';
import { STATUSES } from '@src/constants';
import { WidgetsRepository } from '@src/repositories';

import { IWidgets } from '@src/interfaces';
import { IUserDocument } from '@src/models/user.model';
import { Request } from 'express';
import Logger from '@src/common/logger/logger';

class WidgetService {
  private widgetsRepository: WidgetsRepository;

  constructor(widgetsRepository: WidgetsRepository = new WidgetsRepository()) {
    this.widgetsRepository = widgetsRepository;
  }

  public async createWidgets(widgetData: CreateWidgetDto[]): Promise<IWidgets[]> {
    Logger.info('Widget - service - createWidget');
    return this.widgetsRepository.createWidgets(widgetData);
  }

  public async getWidgets(req: Request): Promise<IWidgets[]> {
    const { clientId } = req.user as unknown as IUserDocument;
    const reqQuery = req.query as unknown as GetWidgetsDataDto;
    if (clientId) {
      reqQuery.clientId = clientId as unknown as string;
    }
    reqQuery.status = reqQuery.status || STATUSES.ACTIVE;
    return this.widgetsRepository.find(reqQuery);
  }

  public async getWidgetsByDashboardId(dashboardId: string): Promise<IWidgets[]> {
    Logger.info('Widgets - service - getWidgetByDashboardId');
    return this.widgetsRepository.find({ dashboardId });
  }

  public async getWidgetById(id: string): Promise<IWidgets | null> {
    Logger.info('Widgets - service - getWidgetById');
    return this.widgetsRepository.findById(id);
  }

  public async createAndUpdateWidget(req: Request) {
    Logger.info('Widgets - services - CreateAndUpdateWidget');

    const { newWidgets = [], updateWidgets = [], removeWidgets = [] } = req.body as unknown as CreateAndUpdateDTO;

    const createOps = newWidgets.map((widget) => ({
      insertOne: {
        document: {
          x: widget.x,
          y: widget.y,
          w: widget.w,
          h: widget.h,
          i: widget.i,
          dashboardId: widget.dashboardId,
        },
      },
    }));

    const updateOps = updateWidgets.map((widget) => ({
      updateOne: {
        filter: { _id: widget.id },
        update: {
          $set: {
            x: widget.x,
            y: widget.y,
            w: widget.w,
            h: widget.h,
            i: widget.i,
            dashboardId: widget.dashboardId,
          },
        },
        upsert: true,
      },
    }));

    const removeOps = removeWidgets.map((widget) => ({
      updateOne: {
        filter: { _id: widget.id },
        update: {
          $set: {
            status: STATUSES.INACTIVE,
          },
        },
        upsert: true,
      },
    }));

    const bulkOps = [...createOps, ...updateOps, ...removeOps];

    return this.widgetsRepository.bulkWrite(bulkOps);
  }
}

export default WidgetService;
