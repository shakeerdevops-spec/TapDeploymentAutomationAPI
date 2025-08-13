import { ERROR_MESSAGES, HttpStatusCodes } from '@src/constants';
import { NextFunction, Request, Response } from 'express';
import { ZodError, ZodSchema } from 'zod';

export const validateRequest = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validated = schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      });
      req.body = validated.body;
      req.params = validated.params;
      req.query = validated.query;
      return next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(HttpStatusCodes.BAD_REQUEST).json({
          statusCode: HttpStatusCodes.BAD_REQUEST,
          message: ERROR_MESSAGES.INVALID_REQUEST,
          errors: error.errors,
        });
      }
      return next(error);
    }
  };
};
