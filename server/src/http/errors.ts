import type { Response } from "express";
import type { ApiError } from "../../../shared/src/contract";

/** Error envelope helper (COMP-HTTPAPI). */
export function sendError(
  res: Response,
  status: number,
  code: string,
  message: string,
  details?: unknown,
): void {
  const body: ApiError = { error: { code, message, ...(details ? { details } : {}) } };
  res.status(status).json(body);
}
