import type { DocType, ExportFormat } from "../../../../shared/src/contract";
import { prefixFilename } from "../../../../shared/src/naming";
import { exportDocument } from "../../api/client";

/** Export and download controls for COMP-EXPORTUI. */
export interface ExportControlsProps {
  productTitle: string;
  docType: DocType;
  content: string;
  onDownload?: (filename: string, blob: Blob) => void;
}

function triggerBrowserDownload(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function ExportControls({
  productTitle,
  docType,
  content,
  onDownload,
}: ExportControlsProps): JSX.Element {
  const run = async (format: ExportFormat) => {
    const blob = await exportDocument({ productTitle, docType, format, content });
    const filename = prefixFilename(productTitle, docType, format);
    if (onDownload) onDownload(filename, blob);
    else triggerBrowserDownload(filename, blob);
  };

  return (
    <div role="group" aria-label="Export actions">
      <button type="button" onClick={() => run("word")}>
        Export Word
      </button>
      <button type="button" onClick={() => run("pdf")}>
        Export PDF
      </button>
      {docType === "UX" && (
        <button type="button" onClick={() => run("mockup")}>
          Download UX
        </button>
      )}
    </div>
  );
}
