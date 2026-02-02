import Fastify from 'fastify';
import cors from '@fastify/cors';
import { exportRoutes } from './routes/export.route.js';
import { previewRoutes } from './routes/preview.route.js';
import { errorHandler } from './middleware/error-handler.js';

export async function createServer() {
  const fastify = Fastify({
    logger: {
      level: 'info',
      transport: {
        target: 'pino-pretty',
        options: {
          translateTime: 'HH:MM:ss Z',
          ignore: 'pid,hostname',
        },
      },
    },
  });

  await fastify.register(cors, {
    origin: true,
    methods: ['GET', 'POST', 'OPTIONS'],
  });

  fastify.setErrorHandler(errorHandler);

  fastify.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  await fastify.register(exportRoutes, { prefix: '/api/export' });
  await fastify.register(previewRoutes, { prefix: '/api/preview' });

  return fastify;
}
