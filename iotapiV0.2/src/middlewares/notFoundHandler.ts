import { Request, Response } from 'express';

import { HttpStatusCodes } from '@src/constants';
import Logger from '@src/common/logger/logger';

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
    // Optionally include more information based on environment
    ...(process.env.NODE_ENV === 'development' && { suggestedRoutes: ['/api/user', '/api/product'] }), // Example
  });
};
