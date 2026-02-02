export interface RenderOptions {
  html?: boolean;
  linkify?: boolean;
  typographer?: boolean;
  breaks?: boolean;
  highlight?: boolean;
  mermaid?: boolean;
  sanitize?: boolean;
  theme?: string;
}

export interface RenderedResult {
  html: string;
  frontmatter: Record<string, unknown>;
  toc?: TocItem[];
}

export interface TocItem {
  level: number;
  text: string;
  id: string;
  children?: TocItem[];
}

export const defaultRenderOptions: RenderOptions = {
  html: true,
  linkify: true,
  typographer: true,
  breaks: false,
  highlight: true,
  mermaid: true,
  sanitize: true,
  theme: 'github',
};
