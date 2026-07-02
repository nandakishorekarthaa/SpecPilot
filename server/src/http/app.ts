import express, { type Express, type Request, type Response } from "express";
import {
  GenerationRequestSchema,
  ExportRequestSchema,
} from "../../../shared/src/contract";
import { generate, ValidationError } from "../app/genService";
import { buildExport } from "../app/exportService";
import { sendError } from "./errors";

/** Express surface for IFACE-GENAPI and IFACE-EXPORTAPI (COMP-HTTPAPI). */
export function createApp(): Express {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // Security headers; user content is never stored server-side (NFR-DATA-NOPERSIST).
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("Cache-Control", "no-store");
    next();
  });

  app.get("/health", (_req: Request, res: Response) => {
    res.json({ status: "ok" });
  });

  app.post("/api/generate", (req: Request, res: Response) => {
    const parsed = GenerationRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return sendError(res, 400, "INVALID_REQUEST", "Request body is invalid.");
    }
    try {
      const response = generate(parsed.data);
      return res.json({ data: response });
    } catch (err) {
      if (err instanceof ValidationError) {
        return sendError(res, 400, "VALIDATION_FAILED", "Input is incomplete.", err.errors);
      }
      return sendError(res, 500, "GENERATION_FAILED", "Could not generate documents.");
    }
  });

  app.post("/api/export", async (req: Request, res: Response) => {
    const parsed = ExportRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return sendError(res, 400, "INVALID_REQUEST", "Export request is invalid.");
    }
    try {
      const { format, content, productTitle, docType } = parsed.data;
      const file = await buildExport(format, content, productTitle, docType);
      res.setHeader("Content-Type", file.contentType);
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${file.filename}"`,
      );
      return res.send(file.buffer);
    } catch {
      return sendError(res, 500, "EXPORT_FAILED", "Could not build the export file.");
    }
  });

  return app;
}
