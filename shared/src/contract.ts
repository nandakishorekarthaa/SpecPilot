import { z } from "zod";

/** Shared contract for IFACE-CONTRACT (COMP-TYPES). */
export const DOC_TYPES = ["PRD", "TRS", "UX"] as const;
export type DocType = (typeof DOC_TYPES)[number];

export const DOC_TYPE_LABELS: Record<DocType, string> = {
  PRD: "Product Requirements Document",
  TRS: "Technical Requirements Specification",
  UX: "UX Design Mockups",
};

export const GenerationRequestSchema = z.object({
  productTitle: z.string(),
  productDetails: z.string(),
  selectedTypes: z.array(z.enum(DOC_TYPES)),
});
export type GenerationRequest = z.infer<typeof GenerationRequestSchema>;

export interface GeneratedDocument {
  type: DocType;
  title: string;
  content: string;
}

export interface GenerationResponse {
  documents: GeneratedDocument[];
}

export const EXPORT_FORMATS = ["word", "pdf", "mockup"] as const;
export type ExportFormat = (typeof EXPORT_FORMATS)[number];

export const ExportRequestSchema = z.object({
  productTitle: z.string(),
  docType: z.enum(DOC_TYPES),
  format: z.enum(EXPORT_FORMATS),
  content: z.string(),
});
export type ExportRequest = z.infer<typeof ExportRequestSchema>;

export interface ApiError {
  error: { code: string; message: string; details?: unknown };
}
