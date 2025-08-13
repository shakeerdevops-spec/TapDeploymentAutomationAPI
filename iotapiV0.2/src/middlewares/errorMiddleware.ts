import { HttpStatusCodes, getReasonPhrase } from '@src/constants';
import { NextFunction, Request, Response } from 'express';

import { ApiError } from '@src/utils';
import { ENV } from '@src/config';
import Logger from '@src/common/logger/logger';
import mongoose from 'mongoose';

const IS_PRODUCTION = ENV === 'prod';

export const errorConverter = (err: any, _req: Request, _res: Response, next: NextFunction) => {
  let error = err;
  if (!(error instanceof ApiError)) {
    const statusCode =
      error.statusCode || error instanceof mongoose.Error
        ? HttpStatusCodes.BAD_REQUEST
        : HttpStatusCodes.INTERNAL_SERVER_ERROR;
    const message = error.message || getReasonPhrase(statusCode);
    error = new ApiError(statusCode, message, false, err.stack);
  }
  next(error);
};

export const notFoundHandler = (req: Request, res: Response) => {
  const errorMessage = 'Not Found';
  const errorCode = HttpStatusCodes.NOT_FOUND;
  const requestUrl = req.originalUrl;

  // Log the not found error
  Logger.warn(`404 - ${errorMessage} - ${requestUrl}`);

  res.status(errorCode).json({
    statusCode: errorCode,
    message: errorMessage,
    url: requestUrl,
    ...(IS_PRODUCTION ? {} : { suggestedRoutes: ['/api/user', '/api/product'] }), // Example for development
  });
};

export const errorHandler = (err: ApiError, _req: Request, res: Response, _next: NextFunction) => {
  let { statusCode, message } = err;

  if (IS_PRODUCTION && !err.isOperational) {
    statusCode = HttpStatusCodes.INTERNAL_SERVER_ERROR;
    message = getReasonPhrase(HttpStatusCodes.INTERNAL_SERVER_ERROR);
  }

  res.locals.errorMessage = err.message;

  const response = {
    statusCode: statusCode,
    message,
    ...(IS_PRODUCTION ? {} : { stack: err.stack }), // Include stack trace only in development
  };

  Logger.error(err); // Log error

  res.status(statusCode).send(response);
};
