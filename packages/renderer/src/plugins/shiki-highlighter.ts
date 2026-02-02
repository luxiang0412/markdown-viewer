import { createHighlighter, type Highlighter, type BundledLanguage, type BundledTheme } from 'shiki';

let highlighterInstance: Highlighter | null = null;
let initPromise: Promise<Highlighter> | null = null;

const SUPPORTED_LANGUAGES: BundledLanguage[] = [
  'javascript',
  'typescript',
  'jsx',
  'tsx',
  'json',
  'html',
  'css',
  'scss',
  'markdown',
  'yaml',
  'bash',
  'shell',
  'python',
  'java',
  'c',
  'cpp',
  'csharp',
  'go',
  'rust',
  'sql',
  'graphql',
  'dockerfile',
  'xml',
  'vue',
  'svelte',
  'php',
  'ruby',
  'swift',
  'kotlin',
];

const THEME: BundledTheme = 'github-dark';

export async function initHighlighter(): Promise<Highlighter> {
  if (highlighterInstance) {
    return highlighterInstance;
  }

  if (initPromise) {
    return initPromise;
  }

  initPromise = createHighlighter({
    themes: [THEME, 'github-light'],
    langs: SUPPORTED_LANGUAGES,
  });

  highlighterInstance = await initPromise;
  return highlighterInstance;
}

export async function highlightCode(
  code: string,
  lang: string,
  theme: BundledTheme = THEME
): Promise<string> {
  const highlighter = await initHighlighter();

  const normalizedLang = normalizeLanguage(lang);
  const loadedLangs = highlighter.getLoadedLanguages();

  if (!loadedLangs.includes(normalizedLang as BundledLanguage)) {
    return `<pre class="shiki"><code>${escapeHtml(code)}</code></pre>`;
  }

  return highlighter.codeToHtml(code, {
    lang: normalizedLang,
    theme,
  });
}

function normalizeLanguage(lang: string): string {
  const aliases: Record<string, string> = {
    js: 'javascript',
    ts: 'typescript',
    sh: 'bash',
    yml: 'yaml',
    md: 'markdown',
    'c++': 'cpp',
    'c#': 'csharp',
  };

  return aliases[lang.toLowerCase()] || lang.toLowerCase();
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function disposeHighlighter(): void {
  if (highlighterInstance) {
    highlighterInstance.dispose();
    highlighterInstance = null;
    initPromise = null;
  }
}
