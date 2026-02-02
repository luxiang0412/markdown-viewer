import type { FastifyInstance } from 'fastify';
import { previewRequestSchema } from '@md2pdf/shared';
import { RendererService } from '../services/renderer.service.js';

const rendererService = new RendererService();

export async function previewRoutes(fastify: FastifyInstance) {
  fastify.post('/', async (request, reply) => {
    const parseResult = previewRequestSchema.safeParse(request.body);

    if (!parseResult.success) {
      return reply.status(400).send({
        success: false,
        message: 'Invalid request body',
        errors: parseResult.error.errors,
      });
    }

    const { markdown } = parseResult.data;

    try {
      const result = await rendererService.render(markdown);

      return {
        success: true,
        html: result.html,
        frontmatter: result.frontmatter,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Render failed';
      fastify.log.error({ err: error }, 'Preview render error');
      return reply.status(500).send({
        success: false,
        message,
      });
    }
  });
}
