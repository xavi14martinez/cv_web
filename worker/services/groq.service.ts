import { GROQ_TIMEOUT_MS } from "../config";
import { AI_ERROR_CODES } from "../errors";
import type {
  AIErrorCode,
  ChatHistoryMessage,
  GroqErrorPayload,
  Env,
} from "../types";
import { jsonError } from "../utils/http-response";
import { normalizeMarkdownTables } from "../utils/markdown";

// -----------------------------------------------------------------------------
// Shared validation helpers
// -----------------------------------------------------------------------------

/**
 * Check whether an unknown value is a plain object-like record.
 *
 * Provider responses are external data and must be validated before access.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// -----------------------------------------------------------------------------
// Groq API request
// -----------------------------------------------------------------------------

/**
 * Send the conversation to Groq.
 *
 * The request is aborted when either the visitor disconnects or the configured
 * timeout expires. Provider and network failures are handled by the caller.
 */
export async function requestGroq(
  env: Env,
  systemPrompt: string,
  history: ChatHistoryMessage[],
  message: string,
  clientSignal: AbortSignal,
): Promise<Response | null> {
  const timeoutSignal = AbortSignal.timeout(GROQ_TIMEOUT_MS);
  const combinedSignal = AbortSignal.any([clientSignal, timeoutSignal]);

  try {
    return await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      signal: combinedSignal,
      headers: {
        Authorization: `Bearer ${env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          ...history,
          {
            role: "user",
            content: message,
          },
        ],
        temperature: 0.2,
        max_completion_tokens: 700,
        include_reasoning: false,
        stream: false,
      }),
    });
  } catch (error) {
    if (clientSignal.aborted) {
      console.info("Groq request cancelled because the client disconnected.");
    } else if (timeoutSignal.aborted) {
      console.error(`Groq request timed out after ${GROQ_TIMEOUT_MS}ms.`);
    } else {
      console.error("Groq connection error:", error);
    }

    return null;
  }
}

// -----------------------------------------------------------------------------
// Groq error handling
// -----------------------------------------------------------------------------

/**
 * Convert provider error information into an application-level error code.
 *
 * Classification prioritizes explicit provider error codes over HTTP status
 * because Groq may use different HTTP statuses for token-related rate limits.
 * Provider messages are inspected internally but never returned to visitors.
 */
function classifyGroqError(
  status: number,
  payload: GroqErrorPayload,
): AIErrorCode {
  const providerCode = payload.error?.code?.toLowerCase() ?? "";
  const providerType = payload.error?.type?.toLowerCase() ?? "";
  const providerMessage = payload.error?.message?.toLowerCase() ?? "";

  const errorDescription = [providerCode, providerType, providerMessage].join(
    " ",
  );

  // Identify exhausted account credits before checking rate limits.
  const quotaIndicators = [
    "insufficient_quota",
    "quota_exceeded",
    "billing_hard_limit_reached",
    "billing_not_active",
    "credit balance",
    "credits exhausted",
    "out of credits",
    "exceeded your current quota",
  ];

  if (
    quotaIndicators.some((indicator) => errorDescription.includes(indicator))
  ) {
    return AI_ERROR_CODES.QUOTA_EXHAUSTED;
  }

  // Groq can report token rate limits with HTTP 413 instead of HTTP 429.
  // The provider error code is more reliable than the HTTP status here.
  if (providerCode === "rate_limit_exceeded" || status === 429) {
    return AI_ERROR_CODES.RATE_LIMITED;
  }

  // Invalid credentials or insufficient permissions indicate configuration.
  if (status === 401 || status === 403) {
    return AI_ERROR_CODES.SERVICE_CONFIGURATION_ERROR;
  }

  return AI_ERROR_CODES.SERVICE_UNAVAILABLE;
}

/**
 * Read and validate the provider error payload.
 *
 * Malformed JSON or unexpected payload structures are treated as empty errors.
 */
async function readGroqError(response: Response): Promise<GroqErrorPayload> {
  try {
    const payload: unknown = await response.json();

    if (!isRecord(payload) || !isRecord(payload.error)) {
      return {};
    }

    const providerError = payload.error;

    return {
      error: {
        ...(typeof providerError.message === "string"
          ? { message: providerError.message }
          : {}),
        ...(typeof providerError.type === "string"
          ? { type: providerError.type }
          : {}),
        ...(typeof providerError.code === "string"
          ? { code: providerError.code }
          : {}),
      },
    };
  } catch {
    return {};
  }
}

/**
 * Map an unsuccessful Groq response to the status and error code expected
 * by the frontend.
 */
async function handleGroqError(response: Response): Promise<Response> {
  const providerError = await readGroqError(response);
  const errorCode = classifyGroqError(response.status, providerError);

  // Only log selected provider metadata, never credentials or full payloads.
  console.error("Groq API error:", {
    status: response.status,
    code: providerError.error?.code,
    type: providerError.error?.type,
    classification: errorCode,
  });

  const status =
    errorCode === AI_ERROR_CODES.RATE_LIMITED
      ? 429
      : errorCode === AI_ERROR_CODES.SERVICE_CONFIGURATION_ERROR
        ? 500
        : errorCode === AI_ERROR_CODES.QUOTA_EXHAUSTED
          ? 503
          : 502;

  const retryAfterHeader = response.headers.get("Retry-After");
  const retryAfter = retryAfterHeader ? Number(retryAfterHeader) : undefined;

  const validRetryAfter =
    retryAfter !== undefined && Number.isFinite(retryAfter) && retryAfter >= 0
      ? retryAfter
      : undefined;

  return jsonError(errorCode, status, validRetryAfter);
}

// -----------------------------------------------------------------------------
// Groq response processing
// -----------------------------------------------------------------------------

/**
 * Extract and validate the assistant reply.
 *
 * Unexpected provider response structures must never cause an unhandled
 * exception in the Worker.
 */
export async function handleGroqResponse(
  response: Response,
): Promise<Response> {
  if (!response.ok) {
    return handleGroqError(response);
  }

  let data: unknown;

  try {
    data = await response.json();
  } catch (error) {
    console.error("Invalid Groq response JSON:", error);
    return jsonError(AI_ERROR_CODES.SERVICE_UNAVAILABLE, 502);
  }

  if (!isRecord(data) || !Array.isArray(data.choices)) {
    return jsonError(AI_ERROR_CODES.SERVICE_UNAVAILABLE, 502);
  }

  const firstChoice = data.choices[0];

  if (!isRecord(firstChoice) || !isRecord(firstChoice.message)) {
    return jsonError(AI_ERROR_CODES.SERVICE_UNAVAILABLE, 502);
  }

  const content = firstChoice.message.content;

  if (content === null || content === undefined) {
    return jsonError(AI_ERROR_CODES.EMPTY_RESPONSE, 502);
  }

  if (typeof content !== "string") {
    return jsonError(AI_ERROR_CODES.SERVICE_UNAVAILABLE, 502);
  }

  const reply = normalizeMarkdownTables(content.trim());

  if (!reply) {
    return jsonError(AI_ERROR_CODES.EMPTY_RESPONSE, 502);
  }

  return Response.json(
    { reply },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
