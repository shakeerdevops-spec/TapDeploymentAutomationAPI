import { NextFunction, Request, Response } from 'express';

import { ApiError } from '@src/utils';
import { DB_NAME } from '@src/config';
import { Error } from 'mongoose';
import { HttpStatusCodes } from '@src/constants';
import { MongoError } from 'mongodb';

export const errorConverter = (err: any, _req: Request, _res: Response, next: NextFunction) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    let statusCode = error.statusCode || HttpStatusCodes.INTERNAL_SERVER_ERROR;

    let message = error.message || HttpStatusCodes[statusCode];

    if (error instanceof Error.ValidationError) {
      statusCode = HttpStatusCodes.BAD_REQUEST;
      const invalidField = Object.values(error?.errors).map((err) => {
        return { filed: err.path, expected: err.kind };
      });

      message = `Invalid ${invalidField[0].filed}. Expected : ${invalidField[0].expected}`;
    } else if ((error as MongoError)?.code === 11000) {
      statusCode = HttpStatusCodes.BAD_REQUEST;
      const field = Object.keys(error.keyValue);
      const errMsg = error?.errorResponse?.errmsg;
      let moduleName = errMsg?.split(`${DB_NAME}.`)[1]?.split(' ')[0];
      moduleName = moduleName?.substring(0, moduleName.length - 1);
      const value = error?.keyValue[field[0]];
      message = `A ${moduleName} with this ${field[0]}(${value}) already exists!`;
    }

    error = new ApiError(statusCode, message, false, err.stack);
  }

  next(error);
};
