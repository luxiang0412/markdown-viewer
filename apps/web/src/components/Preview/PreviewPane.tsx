import { useEffect, useRef } from 'react';
import DOMPurify from 'dompurify';
import { useEditorStore } from '../../stores/editor.store';
import { useMarkdownRenderer } from '../../hooks/useMarkdownRenderer';
import { useMermaid } from '../../hooks/useMermaid';
import '../../styles/preview.css';

export function PreviewPane() {
  const { markdown, theme } = useEditorStore();
  const { result, isRendering, error } = useMarkdownRenderer(markdown);
  const { renderMermaid } = useMermaid({ theme: theme === 'dark' ? 'dark' : 'default' });
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current && result?.html) {
      requestAnimationFrame(() => {
        if (contentRef.current) {
          renderMermaid(contentRef.current);
        }
      });
    }
  }, [result?.html, renderMermaid]);

  const sanitizedHtml = result?.html
    ? DOMPurify.sanitize(result.html, {
        ADD_TAGS: ['svg', 'path', 'g', 'text', 'tspan', 'line', 'rect', 'circle', 'ellipse', 'polygon', 'polyline', 'marker', 'defs', 'clipPath', 'use', 'foreignObject'],
        ADD_ATTR: ['class', 'id', 'style', 'viewBox', 'xmlns', 'd', 'fill', 'stroke', 'stroke-width', 'transform', 'x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry', 'x1', 'y1', 'x2', 'y2', 'points', 'marker-end', 'marker-start', 'text-anchor', 'dominant-baseline', 'font-size', 'font-family', 'font-weight', 'clip-path', 'xlink:href'],
      })
    : '';

  return (
    <div className={`preview-container ${theme}`}>
      <div className="preview-header">
        <span className="preview-title">Preview</span>
        {isRendering && <span className="preview-status">Rendering...</span>}
      </div>
      <div className="preview-content" ref={contentRef}>
        {error ? (
          <div className="preview-error">
            <strong>Render Error:</strong> {error.message}
          </div>
        ) : (
          <article
            className="markdown-body"
            dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
          />
        )}
      </div>
    </div>
  );
}
