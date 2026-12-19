import { GROQ_TIMEOUT_MS } from "../config";
import { jsonError } from "../utils/http-response";

import type {
  AIErrorCode,
  ChatHistoryMessage,
  GroqErrorPayload,
  GroqResponsePayload,
  Env,
} from "../types";

// -----------------------------------------------------------------------------
// Groq API request
// -----------------------------------------------------------------------------

/**
 * Send the conversation to Groq using the configured model and timeout.
 *
 * Return null when the provider request fails or times out.
 */
export async function requestGroq(
  env: Env,
  systemPrompt: string,
  history: ChatHistoryMessage[],
  message: string,
): Promise<Response | null> {
  try {
    return await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(GROQ_TIMEOUT_MS),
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
        max_completion_tokens: 1400,
        include_reasoning: false,
        stream: false,
      }),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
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

  // Groq may return different status codes for exhausted account credits.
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
    return "QUOTA_EXHAUSTED";
  }

  if (status === 429) {
    return "RATE_LIMITED";
  }

  if (status === 401 || status === 403) {
    return "SERVICE_CONFIGURATION_ERROR";
  }

  return "SERVICE_UNAVAILABLE";
}

/**
 * Read the provider error payload without allowing malformed JSON to crash
 * the request handler.
 */
async function readGroqError(response: Response): Promise<GroqErrorPayload> {
  try {
    return (await response.json()) as GroqErrorPayload;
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

  console.error("Groq API error:", {
    status: response.status,
    code: providerError.error?.code,
    type: providerError.error?.type,
    classification: errorCode,
  });

  const status =
    errorCode === "RATE_LIMITED"
      ? 429
      : errorCode === "SERVICE_CONFIGURATION_ERROR"
        ? 500
        : errorCode === "QUOTA_EXHAUSTED"
          ? 503
          : 502;

  const retryAfterHeader = response.headers.get("Retry-After");
  const retryAfter = retryAfterHeader ? Number(retryAfterHeader) : undefined;

  return jsonError(
    errorCode,
    status,
    Number.isFinite(retryAfter) ? retryAfter : undefined,
  );
}

// -----------------------------------------------------------------------------
// Groq response processing
// -----------------------------------------------------------------------------

/**
 * Extract the assistant reply and handle invalid or empty provider responses.
 */
export async function handleGroqResponse(
  response: Response,
): Promise<Response> {
  if (!response.ok) {
    return handleGroqError(response);
  }

  let data: GroqResponsePayload;

  try {
    data = (await response.json()) as GroqResponsePayload;
  } catch (error) {
    console.error("Invalid Groq response JSON:", error);
    return jsonError("SERVICE_UNAVAILABLE", 502);
  }

  const reply = data.choices?.[0]?.message?.content?.trim();

  if (!reply) {
    return jsonError("EMPTY_RESPONSE", 502);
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
