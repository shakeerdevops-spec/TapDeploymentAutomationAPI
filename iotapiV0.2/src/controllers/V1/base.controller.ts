import { Response } from 'express';
import { formatResponse } from '@src/middlewares/responseFormatter';

export class BaseController {
  protected handleSuccess(res: Response, data: any, statusCode: number = 200, message?: string) {
    return res.status(statusCode).json(formatResponse(statusCode, data, undefined, undefined, message));
  }

  protected handleCreated(res: Response, data: any, message?: string) {
    return this.handleSuccess(res, data, 201, message);
  }

  protected handleError(res: Response, statusCode: number, message: string, error?: string) {
    return res.status(statusCode).json(formatResponse(statusCode, null, undefined, undefined, message, error));
  }

  protected handleNotFound(res: Response, message: string) {
    return this.handleError(res, 404, message);
  }

  protected handleDuplicate(res: Response, message: string) {
    return this.handleError(res, 409, message);
  }

  protected handleUnauthorized(res: Response, message: string) {
    return this.handleError(res, 401, message);
  }

  protected handleBadRequest(res: Response, message: string) {
    return this.handleError(res, 400, message);
  }
}
