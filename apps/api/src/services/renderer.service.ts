import { createRenderer, type MarkdownRenderer } from '@md2pdf/renderer';
import type { RenderedResult, RenderOptions } from '@md2pdf/shared';
import sanitizeHtml from 'sanitize-html';

export class RendererService {
  private renderer: MarkdownRenderer;

  constructor(options?: RenderOptions) {
    this.renderer = createRenderer({
      html: true,
      linkify: true,
      typographer: true,
      highlight: true,
      mermaid: true,
      ...options,
    });
  }

  async render(markdown: string): Promise<RenderedResult> {
    const result = await this.renderer.render(markdown);

    result.html = sanitizeHtml(result.html, {
      allowedTags: sanitizeHtml.defaults.allowedTags.concat([
        'img', 'svg', 'path', 'g', 'text', 'tspan', 'line', 'rect', 'circle',
        'ellipse', 'polygon', 'polyline', 'marker', 'defs', 'clipPath', 'use',
        'foreignObject', 'span', 'pre', 'code',
      ]),
      allowedAttributes: {
        ...sanitizeHtml.defaults.allowedAttributes,
        '*': ['class', 'id', 'style'],
        a: ['href', 'name', 'target', 'rel'],
        img: ['src', 'alt', 'width', 'height'],
        svg: ['viewBox', 'xmlns', 'width', 'height', 'fill', 'stroke'],
        path: ['d', 'fill', 'stroke', 'stroke-width', 'transform'],
        g: ['transform', 'fill', 'stroke'],
        text: ['x', 'y', 'text-anchor', 'dominant-baseline', 'font-size', 'font-family', 'font-weight', 'fill'],
        tspan: ['x', 'y', 'dx', 'dy'],
        line: ['x1', 'y1', 'x2', 'y2', 'stroke', 'stroke-width'],
        rect: ['x', 'y', 'width', 'height', 'rx', 'ry', 'fill', 'stroke'],
        circle: ['cx', 'cy', 'r', 'fill', 'stroke'],
        ellipse: ['cx', 'cy', 'rx', 'ry', 'fill', 'stroke'],
        polygon: ['points', 'fill', 'stroke'],
        polyline: ['points', 'fill', 'stroke'],
        marker: ['id', 'markerWidth', 'markerHeight', 'refX', 'refY', 'orient'],
        use: ['href', 'xlink:href', 'x', 'y'],
        pre: ['data-lang'],
      },
      allowedSchemes: ['http', 'https', 'mailto', 'data'],
    });

    return result;
  }
}
