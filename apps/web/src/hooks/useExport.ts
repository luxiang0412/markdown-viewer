import { useCallback } from 'react';
import { useEditorStore } from '../stores/editor.store';
import type { ExportPdfOptions } from '@md2pdf/shared';

export function useExport() {
  const { markdown, setIsExporting, setExportError } = useEditorStore();

  const exportToPdf = useCallback(async (options?: ExportPdfOptions) => {
    setIsExporting(true);
    setExportError(null);

    try {
      const response = await fetch('/api/export/pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          markdown,
          options,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Export failed');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = 'document.pdf';
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="(.+)"/);
        if (match) {
          filename = match[1];
        }
      }

      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Export failed';
      setExportError(message);
      console.error('Export error:', err);
    } finally {
      setIsExporting(false);
    }
  }, [markdown, setIsExporting, setExportError]);

  return { exportToPdf };
}
