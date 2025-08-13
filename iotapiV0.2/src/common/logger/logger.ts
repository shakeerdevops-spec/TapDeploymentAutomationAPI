import { ENV, LOG_TAIL_TOKEN } from '@src/config';

import DailyRotateFile from 'winston-daily-rotate-file'; // Use default import
import { Logtail } from '@logtail/node';
import { LogtailTransport } from '@logtail/winston';
import morgan from 'morgan';
// import morgan from 'morgan';
import path from 'path';
import winston from 'winston';

// Initialize Logtail for centralized logging
const logtail = new Logtail(LOG_TAIL_TOKEN);
const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

const level = ENV === 'dev' ? 'debug' : 'info';

const { combine, timestamp, printf, colorize } = winston.format;

const createFileTransport = (filename: string, level: string) =>
  new DailyRotateFile({
    filename: path.join('logs', filename),
    level,
    datePattern: 'YYYY-MM-DD',
    maxFiles: '30d',
    zippedArchive: true,
  });

const colors = {
  error: 'red',
  warn: 'yellow',
  info: 'green',
  http: 'magenta',
  debug: 'white',
};

winston.addColors(colors);

const format = () => {
  return combine(
    colorize({
      all: true,
    }),
    timestamp({
      format: 'YYYY-MM-DD hh:mm:ss.SSS A',
    }),
    // align(),
    printf((info) => `[${info.timestamp}] ${info.level}: ${info.message}`),
  );
};

const Logger = winston.createLogger({
  levels,
  level,
  format: format(),
  transports: [
    new winston.transports.Console(),
    createFileTransport('Error-logs/error-%DATE%.log', 'error'),
    createFileTransport('HTTP-logs/http-%DATE%.log', 'http'),
    createFileTransport('Debug-logs/debug-%DATE%.log', 'debug'),
    createFileTransport('Warn-logs/warn-%DATE%.log', 'warn'),
    createFileTransport('Info-logs/info-%DATE%.log', 'info'),
    new LogtailTransport(logtail),
  ],
});

export const morganMiddleware = morgan(
  (tokens, req, res) => {
    return [
      tokens.method(req, res),
      tokens.url(req, res),
      tokens.status(req, res),
      tokens.res(req, res, 'content-length'),
      '-',
      tokens['response-time'](req, res),
      'ms',
    ].join(' ');
  },
  {
    stream: {
      write: (message) => {
        Logger.http(message.trim()); // Trim to remove extra newline
      },
    },
  },
);

export default Logger;
