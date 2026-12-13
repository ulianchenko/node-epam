import winston from 'winston';
import { config } from '../config';

const { combine, timestamp, printf } = winston.format;

const logFormat = printf(({ level, message, timestamp: ts }) => `${ts} [${level}]: ${message}`);

const logger = winston.createLogger({
  level: config.LOG_LEVEL || 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    logFormat,
  ),
  transports: [
    new winston.transports.Console(),
  ],
});

export default logger;
