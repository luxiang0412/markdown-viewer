import { useEffect, useCallback, useRef } from 'react';
import mermaid from 'mermaid';

interface UseMermaidOptions {
  theme?: 'default' | 'dark' | 'forest' | 'neutral';
}

export function useMermaid(options: UseMermaidOptions = {}) {
  const { theme = 'dark' } = options;
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      mermaid.initialize({
        startOnLoad: false,
        theme: theme,
        securityLevel: 'loose',
        fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
      });
      initialized.current = true;
    }
  }, [theme]);

  const renderMermaid = useCallback(async (container: HTMLElement) => {
    const mermaidElements = container.querySelectorAll<HTMLPreElement>('pre.mermaid');

    for (const element of Array.from(mermaidElements)) {
      if (element.getAttribute('data-processed') === 'true') {
        continue;
      }

      const code = element.textContent || '';
      if (!code.trim()) continue;

      try {
        const id = `mermaid-${Math.random().toString(36).substring(2, 11)}`;
        const { svg } = await mermaid.render(id, code);

        const wrapper = document.createElement('div');
        wrapper.className = 'mermaid-rendered';
        wrapper.innerHTML = svg;

        element.replaceWith(wrapper);
      } catch (err) {
        console.error('Mermaid rendering error:', err);
        element.classList.add('mermaid-error');
        element.setAttribute('data-processed', 'true');
      }
    }
  }, []);

  return { renderMermaid };
}
