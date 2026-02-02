import { useState, useEffect, useRef } from 'react';
import { createRenderer, type MarkdownRenderer } from '@md2pdf/renderer';
import type { RenderedResult } from '@md2pdf/shared';
import { useDebounce } from './useDebounce';

interface UseMarkdownRendererOptions {
  debounceMs?: number;
}

interface UseMarkdownRendererReturn {
  result: RenderedResult | null;
  isRendering: boolean;
  error: Error | null;
}

export function useMarkdownRenderer(
  markdown: string,
  options: UseMarkdownRendererOptions = {}
): UseMarkdownRendererReturn {
  const { debounceMs = 150 } = options;

  const [result, setResult] = useState<RenderedResult | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const rendererRef = useRef<MarkdownRenderer | null>(null);

  const debouncedMarkdown = useDebounce(markdown, debounceMs);

  useEffect(() => {
    if (!rendererRef.current) {
      rendererRef.current = createRenderer({
        html: true,
        linkify: true,
        typographer: true,
        highlight: true,
        mermaid: true,
      });
    }

    let cancelled = false;

    const renderMarkdown = async () => {
      setIsRendering(true);
      setError(null);

      try {
        const rendered = await rendererRef.current!.render(debouncedMarkdown);
        if (!cancelled) {
          setResult(rendered);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error(String(err)));
        }
      } finally {
        if (!cancelled) {
          setIsRendering(false);
        }
      }
    };

    renderMarkdown();

    return () => {
      cancelled = true;
    };
  }, [debouncedMarkdown]);

  return { result, isRendering, error };
}
