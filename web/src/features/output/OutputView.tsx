import { useEffect, useState } from "react";
import type { GeneratedDocument, DocType } from "../../../../shared/src/contract";

/** Segmented output view with inline editing for COMP-OUTPUTVIEW. */
export interface OutputViewProps {
  documents: GeneratedDocument[];
  onContentChange?: (type: DocType, content: string) => void;
}

export function OutputView({ documents, onContentChange }: OutputViewProps): JSX.Element {
  const [active, setActive] = useState<DocType | null>(documents[0]?.type ?? null);
  const [edits, setEdits] = useState<Record<string, string>>({});

  // Regeneration replaces prior output: reset edits and active tab when docs change.
  useEffect(() => {
    setEdits({});
    setActive(documents[0]?.type ?? null);
  }, [documents]);

  if (documents.length === 0) {
    return <p data-testid="empty-output">No documents generated yet.</p>;
  }

  const activeDoc = documents.find((d) => d.type === active) ?? documents[0];
  const value = edits[activeDoc.type] ?? activeDoc.content;

  const onEdit = (content: string) => {
    setEdits((current) => ({ ...current, [activeDoc.type]: content }));
    onContentChange?.(activeDoc.type, content);
  };

  return (
    <section aria-label="Generated output">
      <div role="tablist" aria-label="Document segments">
        {documents.map((doc) => (
          <button
            key={doc.type}
            role="tab"
            aria-selected={doc.type === activeDoc.type}
            onClick={() => setActive(doc.type)}
          >
            {doc.type}
          </button>
        ))}
      </div>
      <textarea
        aria-label={`${activeDoc.type} content`}
        value={value}
        onChange={(e) => onEdit(e.target.value)}
        rows={16}
        style={{ width: "100%" }}
      />
    </section>
  );
}
