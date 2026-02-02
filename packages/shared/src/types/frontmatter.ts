export interface Frontmatter {
  title?: string;
  author?: string;
  date?: string;
  description?: string;
  tags?: string[];
  theme?: string;
  paperSize?: PaperSize;
  margin?: MarginConfig;
  header?: string;
  footer?: string;
  toc?: boolean;
  tocDepth?: number;
  pageNumbers?: boolean;
  [key: string]: unknown;
}

export type PaperSize = 'A4' | 'A3' | 'Letter' | 'Legal' | 'Tabloid';

export interface MarginConfig {
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
}

export interface ParsedDocument {
  frontmatter: Frontmatter;
  content: string;
}
