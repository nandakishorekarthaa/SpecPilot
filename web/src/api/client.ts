import type {
  GenerationRequest,
  GenerationResponse,
  ExportRequest,
} from "../../../shared/src/contract";

/** Browser API client for IFACE-APICLIENT (COMP-APICLIENT). */
export class ApiClientError extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

const jsonHeaders = { "Content-Type": "application/json" };

export async function generateDocuments(
  request: GenerationRequest,
  fetchImpl: typeof fetch = fetch,
): Promise<GenerationResponse> {
  const res = await fetchImpl("/api/generate", {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify(request),
  });
  const body = await res.json();
  if (!res.ok) {
    const code = body?.error?.code ?? "UNKNOWN";
    const message = body?.error?.message ?? "Request failed.";
    throw new ApiClientError(code, message);
  }
  return body.data as GenerationResponse;
}

export async function exportDocument(
  request: ExportRequest,
  fetchImpl: typeof fetch = fetch,
): Promise<Blob> {
  const res = await fetchImpl("/api/export", {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify(request),
  });
  if (!res.ok) {
    throw new ApiClientError("EXPORT_FAILED", "Export failed.");
  }
  return res.blob();
}
