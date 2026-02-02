import { useExport } from '../../hooks/useExport';
import { useEditorStore } from '../../stores/editor.store';

export function ExportButton() {
  const { exportToPdf } = useExport();
  const { isExporting, exportError } = useEditorStore();

  return (
    <div className="export-container">
      <button
        className="export-button"
        onClick={() => exportToPdf()}
        disabled={isExporting}
        title="Export to PDF"
      >
        {isExporting ? (
          <>
            <svg className="spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" strokeOpacity="0.25"/>
              <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
            </svg>
            Exporting...
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7,10 12,15 17,10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Export PDF
          </>
        )}
      </button>
      {exportError && (
        <div className="export-error" title={exportError}>
          Export failed
        </div>
      )}
    </div>
  );
}
