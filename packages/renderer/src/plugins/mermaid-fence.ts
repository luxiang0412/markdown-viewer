import type MarkdownIt from 'markdown-it';

export function mermaidFencePlugin(md: MarkdownIt): void {
  const defaultFence = md.renderer.rules.fence?.bind(md.renderer.rules);

  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const info = token.info.trim();

    if (info === 'mermaid') {
      const code = token.content.trim();
      const id = `mermaid-${idx}-${Date.now()}`;

      return `<div class="mermaid-container">
  <pre class="mermaid" id="${id}">${escapeHtml(code)}</pre>
</div>\n`;
    }

    if (defaultFence) {
      return defaultFence(tokens, idx, options, env, self);
    }

    return self.renderToken(tokens, idx, options);
  };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
