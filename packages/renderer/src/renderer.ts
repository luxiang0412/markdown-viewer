import MarkdownIt from 'markdown-it';
import anchor from 'markdown-it-anchor';
import matter from 'gray-matter';
import type { RenderOptions, RenderedResult, TocItem, Frontmatter } from '@md2pdf/shared';
import { defaultRenderOptions } from '@md2pdf/shared';
import { mermaidFencePlugin } from './plugins/mermaid-fence.js';
import { highlightCode, initHighlighter } from './plugins/shiki-highlighter.js';

export class MarkdownRenderer {
  private md: MarkdownIt;
  private options: RenderOptions;
  private toc: TocItem[] = [];
  private initialized = false;

  constructor(options: RenderOptions = {}) {
    this.options = { ...defaultRenderOptions, ...options };

    this.md = new MarkdownIt({
      html: this.options.html,
      linkify: this.options.linkify,
      typographer: this.options.typographer,
      breaks: this.options.breaks,
      highlight: (code, lang) => {
        return `<pre class="code-placeholder" data-lang="${lang}">${this.escapeHtml(code)}</pre>`;
      },
    });

    this.setupPlugins();
  }

  private setupPlugins(): void {
    this.md.use(anchor, {
      permalink: anchor.permalink.ariaHidden({
        placement: 'before',
        symbol: '#',
        class: 'header-anchor',
      }),
      slugify: this.slugify.bind(this),
      callback: (token: { tag: string }, info: { slug: string; title: string }) => {
        const level = parseInt(token.tag.substring(1), 10);
        this.toc.push({
          level,
          text: info.title,
          id: info.slug,
        });
      },
    });

    if (this.options.mermaid) {
      this.md.use(mermaidFencePlugin);
    }
  }

  private slugify(str: string): string {
    return str
      .toLowerCase()
      .trim()
      .replace(/[\s]+/g, '-')
      .replace(/[^\w\u4e00-\u9fff-]/g, '')
      .replace(/--+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  async init(): Promise<void> {
    if (this.initialized) return;

    if (this.options.highlight) {
      await initHighlighter();
    }

    this.initialized = true;
  }

  parseFrontmatter(markdown: string): { frontmatter: Frontmatter; content: string } {
    const { data, content } = matter(markdown);
    return {
      frontmatter: data as Frontmatter,
      content,
    };
  }

  async render(markdown: string): Promise<RenderedResult> {
    await this.init();

    this.toc = [];

    const { frontmatter, content } = this.parseFrontmatter(markdown);

    let html = this.md.render(content);

    if (this.options.highlight) {
      html = await this.processCodeHighlighting(html);
    }

    return {
      html,
      frontmatter,
      toc: this.buildTocTree(this.toc),
    };
  }

  renderSync(markdown: string): RenderedResult {
    this.toc = [];

    const { frontmatter, content } = this.parseFrontmatter(markdown);
    const html = this.md.render(content);

    return {
      html,
      frontmatter,
      toc: this.buildTocTree(this.toc),
    };
  }

  private async processCodeHighlighting(html: string): Promise<string> {
    const codeBlockRegex = /<pre class="code-placeholder" data-lang="([^"]*)">([\s\S]*?)<\/pre>/g;
    const matches: { match: string; lang: string; code: string }[] = [];

    let match;
    while ((match = codeBlockRegex.exec(html)) !== null) {
      matches.push({
        match: match[0],
        lang: match[1],
        code: this.unescapeHtml(match[2]),
      });
    }

    for (const { match: original, lang, code } of matches) {
      if (lang && lang !== 'mermaid') {
        const highlighted = await highlightCode(code, lang);
        html = html.replace(original, highlighted);
      } else if (!lang) {
        html = html.replace(
          original,
          `<pre><code>${this.escapeHtml(code)}</code></pre>`
        );
      }
    }

    return html;
  }

  private unescapeHtml(str: string): string {
    return str
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
  }

  private buildTocTree(flatToc: TocItem[]): TocItem[] {
    if (flatToc.length === 0) return [];

    const result: TocItem[] = [];
    const stack: TocItem[] = [];

    for (const item of flatToc) {
      const newItem: TocItem = { ...item, children: [] };

      while (stack.length > 0 && stack[stack.length - 1].level >= item.level) {
        stack.pop();
      }

      if (stack.length === 0) {
        result.push(newItem);
      } else {
        const parent = stack[stack.length - 1];
        if (!parent.children) {
          parent.children = [];
        }
        parent.children.push(newItem);
      }

      stack.push(newItem);
    }

    return result;
  }
}

export function createRenderer(options?: RenderOptions): MarkdownRenderer {
  return new MarkdownRenderer(options);
}
