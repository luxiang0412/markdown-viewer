import type { PaperSize, MarginConfig } from './frontmatter.js';

export interface ExportPdfOptions {
  paperSize?: PaperSize;
  margin?: MarginConfig;
  landscape?: boolean;
  printBackground?: boolean;
  scale?: number;
  displayHeaderFooter?: boolean;
  headerTemplate?: string;
  footerTemplate?: string;
  pageRanges?: string;
  preferCSSPageSize?: boolean;
}

export interface ExportRequest {
  markdown: string;
  options?: ExportPdfOptions;
  theme?: string;
}

export interface ExportResponse {
  success: boolean;
  data?: Buffer;
  filename?: string;
  error?: string;
}

export interface PreviewRequest {
  markdown: string;
  theme?: string;
}

export interface PreviewResponse {
  html: string;
  frontmatter: Record<string, unknown>;
}

export const defaultExportOptions: ExportPdfOptions = {
  paperSize: 'A4',
  margin: {
    top: '20mm',
    right: '15mm',
    bottom: '20mm',
    left: '15mm',
  },
  landscape: false,
  printBackground: true,
  scale: 1,
  displayHeaderFooter: false,
  preferCSSPageSize: false,
};

export const paperSizeDimensions: Record<PaperSize, { width: string; height: string }> = {
  A4: { width: '210mm', height: '297mm' },
  A3: { width: '297mm', height: '420mm' },
  Letter: { width: '8.5in', height: '11in' },
  Legal: { width: '8.5in', height: '14in' },
  Tabloid: { width: '11in', height: '17in' },
};
