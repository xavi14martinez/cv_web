import type { Locale } from "../i18n/locale";

export const MAX_MESSAGE_LENGTH = 2000;

export interface ChatHistoryMessage {
  role: "assistant" | "user";
  content: string;
}

export type ChatErrorCode =
  | "INVALID_MESSAGE"
  | "EMPTY_RESPONSE"
  | "SERVICE_UNAVAILABLE"
  | "QUOTA_EXHAUSTED"
  | "RATE_LIMITED"
  | "SERVICE_CONFIGURATION_ERROR"
  | "INTERNAL_ERROR";

const CHAT_ERROR_CODES = new Set<ChatErrorCode>([
  "INVALID_MESSAGE",
  "EMPTY_RESPONSE",
  "SERVICE_UNAVAILABLE",
  "QUOTA_EXHAUSTED",
  "RATE_LIMITED",
  "SERVICE_CONFIGURATION_ERROR",
  "INTERNAL_ERROR",
]);

export class ChatServiceError extends Error {
  readonly code: ChatErrorCode;

  constructor(code: ChatErrorCode) {
    super(code);
    this.name = "ChatServiceError";
    this.code = code;
  }
}

/**
 * Checks whether a value is a plain object-like record.
 * This prevents unsafe property access on null, arrays and primitives.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Checks whether a value matches one of the known API error codes.
 */
function isChatErrorCode(code: unknown): code is ChatErrorCode {
  return typeof code === "string" && CHAT_ERROR_CODES.has(code as ChatErrorCode);
}

/**
 * Extracts a known error code from an untrusted API response.
 * Falls back to the HTTP status when the response has no recognized code.
 */
function getErrorCode(status: number, payload: unknown): ChatErrorCode {
  if (isRecord(payload) && isRecord(payload.error)) {
    const code = payload.error.code;

    if (isChatErrorCode(code)) {
      return code;
    }
  }

  if (status === 429) {
    return "RATE_LIMITED";
  }

  if (status >= 500) {
    return "SERVICE_UNAVAILABLE";
  }

  return "INTERNAL_ERROR";
}

/**
 * Sends a message to the AI Worker and validates its response.
 *
 * Only user messages are included in the conversation history.
 * Assistant messages are discarded by the Worker because client-provided
 * assistant responses cannot be trusted.
 */
export async function sendMessage(
  message: string,
  locale: Locale,
  history: ChatHistoryMessage[],
): Promise<string> {
  let response: Response;

  try {
    response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        locale,
        history: history.filter(({ role }) => role === "user").slice(-6),
      }),
    });
  } catch {
    throw new ChatServiceError("SERVICE_UNAVAILABLE");
  }

  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    if (!response.ok) {
      throw new ChatServiceError(getErrorCode(response.status, null));
    }

    throw new ChatServiceError("EMPTY_RESPONSE");
  }

  if (!response.ok) {
    throw new ChatServiceError(getErrorCode(response.status, payload));
  }

  if (!isRecord(payload) || typeof payload.reply !== "string") {
    throw new ChatServiceError("EMPTY_RESPONSE");
  }

  const reply = payload.reply.trim();

  if (!reply) {
    throw new ChatServiceError("EMPTY_RESPONSE");
  }

  return reply;
}
