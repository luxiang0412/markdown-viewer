import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';

export function errorHandler(
  error: FastifyError,
  _request: FastifyRequest,
  reply: FastifyReply
) {
  const statusCode = error.statusCode || 500;

  console.error('Error:', error.message);
  if (statusCode >= 500) {
    console.error(error.stack);
  }

  reply.status(statusCode).send({
    success: false,
    error: error.name || 'Error',
    message: error.message || 'An unexpected error occurred',
    statusCode,
  });
}
