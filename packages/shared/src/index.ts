// Types
export type {
  Frontmatter,
  PaperSize,
  MarginConfig,
  ParsedDocument,
} from './types/frontmatter.js';

export type {
  RenderOptions,
  RenderedResult,
  TocItem,
} from './types/render-options.js';

export type {
  ExportPdfOptions,
  ExportRequest,
  ExportResponse,
  PreviewRequest,
  PreviewResponse,
} from './types/export-options.js';

// Defaults
export {
  defaultRenderOptions,
} from './types/render-options.js';

export {
  defaultExportOptions,
  paperSizeDimensions,
} from './types/export-options.js';

// Schemas
export {
  paperSizeSchema,
  marginConfigSchema,
  frontmatterSchema,
  exportPdfOptionsSchema,
  exportRequestSchema,
  previewRequestSchema,
} from './schemas/frontmatter.schema.js';

export type {
  FrontmatterSchema,
  ExportPdfOptionsSchema,
  ExportRequestSchema,
  PreviewRequestSchema,
} from './schemas/frontmatter.schema.js';
