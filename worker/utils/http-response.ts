import type { AIErrorCode } from "../types";

/**
 * Return a standardized JSON error without exposing internal details.
 *
 * @param code - Application-level error code.
 * @param status - HTTP response status.
 * @param retryAfter - Optional retry delay in seconds.
 */
export function jsonError(
  code: AIErrorCode,
  status: number,
  retryAfter?: number,
): Response {
  const headers = new Headers({
    "Cache-Control": "no-store",
  });

  if (retryAfter !== undefined) {
    headers.set("Retry-After", String(retryAfter));
  }

  return Response.json(
    {
      error: {
        code,
      },
    },
    {
      status,
      headers,
    },
  );
}
