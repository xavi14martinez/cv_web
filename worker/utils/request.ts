import { MAX_BODY_BYTES } from "../config";
import { AI_ERROR_CODES } from "../errors";
import type { Env } from "../types";
import { jsonError } from "./http-response";

/**
 * Represents an invalid UTF-8 request body.
 */
class InvalidBodyEncodingError extends Error {
  constructor() {
    super("Request body contains invalid UTF-8.");
    this.name = "InvalidBodyEncodingError";
  }
}

/**
 * Validate that the request comes from the same origin as the Worker.
 *
 * Origin validation helps prevent cross-origin browser requests.
 * It is not authentication: non-browser clients can forge this header.
 */
function validateOrigin(request: Request): Response | null {
  const origin = request.headers.get("Origin");

  if (!origin) {
    return jsonError(AI_ERROR_CODES.ORIGIN_NOT_ALLOWED, 403);
  }

  try {
    const parsedOrigin = new URL(origin);
    const requestOrigin = new URL(request.url).origin;

    // The Origin header must contain only the serialized origin.
    if (
      origin !== parsedOrigin.origin ||
      parsedOrigin.origin !== requestOrigin
    ) {
      return jsonError(AI_ERROR_CODES.ORIGIN_NOT_ALLOWED, 403);
    }
  } catch {
    return jsonError(AI_ERROR_CODES.ORIGIN_NOT_ALLOWED, 403);
  }

  // Reject browser requests explicitly marked as cross-site.
  if (request.headers.get("Sec-Fetch-Site") === "cross-site") {
    return jsonError(AI_ERROR_CODES.ORIGIN_NOT_ALLOWED, 403);
  }

  return null;
}

/**
 * Validate the HTTP method, origin, content type, declared payload size
 * and API key.
 *
 * Content-Length is only an early check. The actual request stream is also
 * limited to prevent clients from bypassing the payload size restriction.
 */
export function validateRequest(request: Request, env: Env): Response | null {
  if (request.method !== "POST") {
    return Response.json(
      { error: { code: AI_ERROR_CODES.METHOD_NOT_ALLOWED } },
      { status: 405 },
    );
  }

  const originError = validateOrigin(request);

  if (originError) {
    return originError;
  }

  const contentType = request.headers
    .get("Content-Type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();

  if (contentType !== "application/json") {
    return Response.json(
      { error: { code: AI_ERROR_CODES.UNSUPPORTED_CONTENT_TYPE } },
      { status: 415 },
    );
  }

  const contentLength = Number(request.headers.get("Content-Length"));

  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return Response.json(
      { error: { code: AI_ERROR_CODES.REQUEST_TOO_LARGE } },
      { status: 413 },
    );
  }

  if (!env.GROQ_API_KEY) {
    console.error("AI Assistant: GROQ_API_KEY is not configured.");
    return jsonError(AI_ERROR_CODES.SERVICE_CONFIGURATION_ERROR, 500);
  }

  return null;
}

/**
 * Read the request stream while enforcing the maximum allowed body size.
 *
 * Returns null when the body is missing or exceeds the configured limit.
 * Throws InvalidBodyEncodingError when the payload is not valid UTF-8.
 */
async function readLimitedBody(request: Request): Promise<string | null> {
  if (!request.body) {
    return null;
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      totalBytes += value.byteLength;

      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return null;
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;

  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(body);
  } catch {
    throw new InvalidBodyEncodingError();
  }
}

/**
 * Read and parse the JSON request body.
 *
 * The parsed value is intentionally returned as unknown. Its structure must
 * be validated by the chat handler before accessing any properties.
 *
 * Expected client errors are returned as HTTP responses. Unexpected errors
 * are allowed to propagate to the Worker-level error handler.
 */
export async function parseRequestBody(
  request: Request,
): Promise<unknown | Response> {
  let rawBody: string | null;

  try {
    rawBody = await readLimitedBody(request);
  } catch (error) {
    if (error instanceof InvalidBodyEncodingError) {
      return Response.json(
        { error: { code: AI_ERROR_CODES.INVALID_ENCODING } },
        { status: 400 },
      );
    }

    throw error;
  }

  if (rawBody === null) {
    return Response.json(
      { error: { code: AI_ERROR_CODES.REQUEST_TOO_LARGE } },
      { status: 413 },
    );
  }

  try {
    return JSON.parse(rawBody) as unknown;
  } catch {
    return Response.json(
      { error: { code: AI_ERROR_CODES.INVALID_JSON } },
      { status: 400 },
    );
  }
}
