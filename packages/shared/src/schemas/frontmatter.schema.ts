import { z } from 'zod';

export const paperSizeSchema = z.enum(['A4', 'A3', 'Letter', 'Legal', 'Tabloid']);

export const marginConfigSchema = z.object({
  top: z.string().optional(),
  right: z.string().optional(),
  bottom: z.string().optional(),
  left: z.string().optional(),
});

export const frontmatterSchema = z.object({
  title: z.string().optional(),
  author: z.string().optional(),
  date: z.string().optional(),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  theme: z.string().optional(),
  paperSize: paperSizeSchema.optional(),
  margin: marginConfigSchema.optional(),
  header: z.string().optional(),
  footer: z.string().optional(),
  toc: z.boolean().optional(),
  tocDepth: z.number().min(1).max(6).optional(),
  pageNumbers: z.boolean().optional(),
}).passthrough();

export const exportPdfOptionsSchema = z.object({
  paperSize: paperSizeSchema.optional(),
  margin: marginConfigSchema.optional(),
  landscape: z.boolean().optional(),
  printBackground: z.boolean().optional(),
  scale: z.number().min(0.1).max(2).optional(),
  displayHeaderFooter: z.boolean().optional(),
  headerTemplate: z.string().optional(),
  footerTemplate: z.string().optional(),
  pageRanges: z.string().optional(),
  preferCSSPageSize: z.boolean().optional(),
});

export const exportRequestSchema = z.object({
  markdown: z.string().min(1),
  options: exportPdfOptionsSchema.optional(),
  theme: z.string().optional(),
});

export const previewRequestSchema = z.object({
  markdown: z.string(),
  theme: z.string().optional(),
});

export type FrontmatterSchema = z.infer<typeof frontmatterSchema>;
export type ExportPdfOptionsSchema = z.infer<typeof exportPdfOptionsSchema>;
export type ExportRequestSchema = z.infer<typeof exportRequestSchema>;
export type PreviewRequestSchema = z.infer<typeof previewRequestSchema>;
