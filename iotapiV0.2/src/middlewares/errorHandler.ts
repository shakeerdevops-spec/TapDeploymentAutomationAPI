import { HttpStatusCodes, getReasonPhrase } from '@src/constants';
import { NextFunction, Request, Response } from 'express';

import { ApiError } from '@src/utils';
import { ENV } from '@src/config';
import Logger from '@src/common/logger/logger';

const IS_PRODUCTION = ENV === 'prod';

export const errorHandler = (err: ApiError, _: Request, res: Response, _n: NextFunction) => {
  let { statusCode, message } = err;

  if (IS_PRODUCTION && !err.isOperational) {
    statusCode = HttpStatusCodes.INTERNAL_SERVER_ERROR;
    message = getReasonPhrase(HttpStatusCodes.INTERNAL_SERVER_ERROR);
  }

  res.locals.errorMessage = err.message;

  const response = {
    statusCode: statusCode,
    message,
    ...(!IS_PRODUCTION && { stack: err.stack }),
  };

  if (!IS_PRODUCTION) {
    Logger.error(err);
  }

  res.status(statusCode).send(response);
};
