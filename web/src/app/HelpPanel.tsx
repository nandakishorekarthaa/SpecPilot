import { DOC_TYPE_LABELS } from "../../../shared/src/contract";

/** In-app help panel content for NFR-DOC-USERHELP (COMP-APPSHELL). */
export function HelpPanel(): JSX.Element {
  return (
    <details data-testid="help-panel">
      <summary>Help</summary>
      <div>
        <p>Enter a product title and details, choose the documents to generate, then export.</p>
        <ul>
          <li>{DOC_TYPE_LABELS.PRD}: business-facing requirements.</li>
          <li>{DOC_TYPE_LABELS.TRS}: technical requirements.</li>
          <li>{DOC_TYPE_LABELS.UX}: user journeys and UI mockups.</li>
          <li>Export a document to Word or PDF, or download the UX mockups.</li>
        </ul>
      </div>
    </details>
  );
}
