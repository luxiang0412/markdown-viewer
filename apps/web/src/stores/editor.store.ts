import { create } from 'zustand';

const DEFAULT_MARKDOWN = `---
title: Welcome to MD2PDF
author: Your Name
date: ${new Date().toISOString().split('T')[0]}
---

# Welcome to MD2PDF

A powerful Markdown editor with live preview and PDF export.

## Features

- **Live Preview**: See your changes in real-time
- **Mermaid Diagrams**: Create flowcharts and diagrams
- **Code Highlighting**: Syntax highlighting for 30+ languages
- **PDF Export**: Export your documents with WYSIWYG styling

## Code Example

\`\`\`typescript
interface User {
  name: string;
  email: string;
}

function greet(user: User): string {
  return \`Hello, \${user.name}!\`;
}
\`\`\`

## Mermaid Diagram

\`\`\`mermaid
graph TD
    A[Start] --> B{Is it working?}
    B -->|Yes| C[Great!]
    B -->|No| D[Debug]
    D --> B
\`\`\`

## Table Example

| Feature | Status |
|---------|--------|
| Editor | Done |
| Preview | Done |
| Export | Done |

## Math Support

Inline math: $E = mc^2$

---

Happy writing!
`;

interface EditorState {
  markdown: string;
  theme: 'light' | 'dark';
  isExporting: boolean;
  exportError: string | null;
  setMarkdown: (markdown: string) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  setIsExporting: (isExporting: boolean) => void;
  setExportError: (error: string | null) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  markdown: DEFAULT_MARKDOWN,
  theme: 'dark',
  isExporting: false,
  exportError: null,
  setMarkdown: (markdown) => set({ markdown }),
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
  setIsExporting: (isExporting) => set({ isExporting }),
  setExportError: (exportError) => set({ exportError }),
}));
