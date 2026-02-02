import Editor from '@monaco-editor/react';
import { useEditorStore } from '../../stores/editor.store';

export function MonacoEditor() {
  const { markdown, setMarkdown, theme } = useEditorStore();

  return (
    <div className="editor-container">
      <div className="editor-header">
        <span className="editor-title">Editor</span>
        <span className="editor-lang">Markdown</span>
      </div>
      <Editor
        height="100%"
        defaultLanguage="markdown"
        value={markdown}
        onChange={(value) => setMarkdown(value || '')}
        theme={theme === 'dark' ? 'vs-dark' : 'light'}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          wordWrap: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          padding: { top: 16 },
          fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
          renderLineHighlight: 'line',
          cursorBlinking: 'smooth',
          smoothScrolling: true,
        }}
      />
    </div>
  );
}
