import { APP_NAME, ENV, PORT } from './config';
import express, { Express } from 'express';

import ExpressApp from './app';
import Logger from './common/logger/logger';
import { connectToDB } from './database';
import connectToWebsocket from './websocket';

// import rateLimit from 'express-rate-limit';

const StartServer = async () => {
  const app: Express = express();

  /** Rate Limiting */
  // const limiter = rateLimit({
  //   windowMs: 15 * 60 * 1000, // 15 minutes
  //   max: 100, // limit each IP to 100 requests per windowMs
  // });
  // app.use(limiter);

  /** Express App Middleware and Routing */
  await ExpressApp(app);

  /** Database Connectivity */
  await connectToDB();

  /** Server */
  const server = app.listen(PORT, () => {
    Logger.info(`${APP_NAME} API Server is up and running in ${ENV} mode @ http://localhost:${PORT}`);
  });

  server.on('error', (err) => {
    console.log('🚀 ~ server.on ~ error:', err);
    Logger.error(err);
    process.exit(1);
  });

  const wss = connectToWebsocket(server);

  const shutdown = () => {
    wss.clients.forEach((socket) => {
      socket.close();
    });
    Logger.info('Received shutdown signal, closing server...');
    server.close(() => {
      Logger.info('Server closed gracefully');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
};

StartServer();
