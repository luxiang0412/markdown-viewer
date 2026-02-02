import type { FastifyInstance } from 'fastify';
import { exportRequestSchema } from '@md2pdf/shared';
import { PdfExportService } from '../services/pdf-export.service.js';

const pdfService = new PdfExportService();

export async function exportRoutes(fastify: FastifyInstance) {
  fastify.post('/pdf', async (request, reply) => {
    const parseResult = exportRequestSchema.safeParse(request.body);

    if (!parseResult.success) {
      return reply.status(400).send({
        success: false,
        message: 'Invalid request body',
        errors: parseResult.error.errors,
      });
    }

    const { markdown, options, theme } = parseResult.data;

    try {
      const pdfBuffer = await pdfService.exportToPdf(markdown, options, theme);

      const timestamp = new Date().toISOString().slice(0, 10);
      const filename = `document-${timestamp}.pdf`;

      reply
        .header('Content-Type', 'application/pdf')
        .header('Content-Disposition', `attachment; filename="${filename}"`)
        .header('Content-Length', pdfBuffer.length)
        .send(pdfBuffer);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Export failed';
      fastify.log.error({ err: error }, 'PDF export error');
      return reply.status(500).send({
        success: false,
        message,
      });
    }
  });

  fastify.addHook('onClose', async () => {
    await pdfService.close();
  });
}
