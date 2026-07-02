import { useState } from "react";
import type {
  GeneratedDocument,
  GenerationRequest,
  DocType,
} from "../../shared/src/contract";
import { generateDocuments } from "./api/client";
import { AppShell } from "./app/AppShell";
import { ThemeProvider } from "./theme/ThemeProvider";
import { InputForm } from "./features/input/InputForm";
import { OutputView } from "./features/output/OutputView";
import { ExportControls } from "./features/export/ExportControls";

/** Top-level composition of the SpecPilot app. */
export function App(): JSX.Element {
  const [documents, setDocuments] = useState<GeneratedDocument[]>([]);
  const [pending, setPending] = useState(false);
  const [active, setActive] = useState<DocType | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onGenerate = async (request: GenerationRequest) => {
    setPending(true);
    setError(null);
    try {
      const response = await generateDocuments(request);
      setDocuments(response.documents);
      setActive(response.documents[0]?.type ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed.");
    } finally {
      setPending(false);
    }
  };

  const activeDoc = documents.find((d) => d.type === active) ?? documents[0];

  return (
    <ThemeProvider>
      <AppShell>
        <InputForm onGenerate={onGenerate} pending={pending} />
        {error && <p role="alert">{error}</p>}
        <OutputView documents={documents} onContentChange={() => undefined} />
        {activeDoc && (
          <ExportControls
            productTitle={activeDoc.title}
            docType={activeDoc.type}
            content={activeDoc.content}
          />
        )}
      </AppShell>
    </ThemeProvider>
  );
}
