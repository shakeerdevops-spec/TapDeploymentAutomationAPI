import './clickhouse/index';
import './mqttClient';
import './utils/passport';

import { errorConverter, errorHandler, notFoundHandler } from './middlewares';
import express, { Express } from 'express';

import compression from 'compression';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import morgan from 'morgan';
import { morganMiddleware } from './common/logger/logger';
import passport from 'passport';
import { routes } from './routes';
import swaggerDocument from '@src/common/documentation/swaggerOutput.json';
import swaggerUi from 'swagger-ui-express';
import xss from 'xss-clean';

// Load environment variables
dotenv.config();

const ExpressApp = async (app: Express): Promise<void> => {
  /** ==== Middlewares ==== */

  // Set security HTTP headers
  app.use(helmet());

  // Development logging
  app.use(morgan('dev'));
  app.use(morganMiddleware);

  // Enable CORS
  app.use(cors());
  app.options('*', cors());

  // Sanitize data
  app.use(xss());
  app.use(mongoSanitize());

  // gzip compression
  app.use(compression());

  // JSON request body parser
  app.use(express.json({ limit: '1mb' }));

  // URL-encoded request body parser
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // Swagger API documentation
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  // Register routes
  app.use('/api', routes);

  // Convert errors to ApiError format
  app.use(errorConverter);

  // Handle 404 errors
  app.use(notFoundHandler);

  // Error handling middleware
  app.use(errorHandler);

  // initialize passport
  app.use(passport.initialize());
};

export default ExpressApp;
