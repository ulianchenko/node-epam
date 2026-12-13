import express from 'express';
import bodyParser from 'body-parser';
import { Socket } from 'net';
import { Server } from 'http';
import { requestLogger } from './middlewares/request-logger';
import productsRouter from './routes/products.routes';
import authRouter from './routes/auth.routes';
import healthRouter from './routes/health.routes';
import { initOrm } from './env/postgresql-connection';
import { config } from './config';
import logger from './utils/logger';

export const app = express();

app.use(bodyParser.json());
app.use(requestLogger);
app.use('/api', healthRouter);
app.use('/api/products', productsRouter);
app.use('/api/auth', authRouter);

export const shutdown = (server: Server, connections: Socket[], signal: string) => {
  logger.info(`Received ${signal}. Closing server...`);

  connections.forEach((connection) => {
    connection.end();
  });

  server.close((err) => {
    if (err) {
      logger.error(`Error closing server: ${err.message}`);
      process.exit(1);
      return;
    }

    logger.info('Server closed');
    process.exit(0);
  });

  setTimeout(() => {
    connections.forEach((connection) => {
      connection.destroy();
    });
  }, 10000);

  setTimeout(() => {
    process.exit(1);
  }, 20000);
};

export const bootstrap = async () => {
  await initOrm();

  const port = Number(config.PORT) || 8000;
  const server = app.listen(port, () => {
    logger.info(`Server is started on port ${port}`);
  });

  const connections: Socket[] = [];
  server.on('connection', (connection: Socket) => {
    connections.push(connection);
    connection.on('close', () => {
      const index = connections.indexOf(connection);
      if (index !== -1) {
        connections.splice(index, 1);
      }
    });
  });

  process.on('SIGTERM', () => shutdown(server, connections, 'SIGTERM'));
  process.on('SIGINT', () => shutdown(server, connections, 'SIGINT'));

  return server;
};
