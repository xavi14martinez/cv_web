import type { Locale } from "../i18n/locale";

export interface ChatHistoryMessage {
  role: "assistant" | "user";
  content: string;
}

export type ChatErrorCode =
  | "EMPTY_RESPONSE"
  | "SERVICE_UNAVAILABLE"
  | "QUOTA_EXHAUSTED"
  | "RATE_LIMITED"
  | "SERVICE_CONFIGURATION_ERROR"
  | "INTERNAL_ERROR";

interface ChatResponse {
  reply?: string;
  error?: {
    code?: string;
  };
}

const CHAT_ERROR_CODES: ChatErrorCode[] = [
  "EMPTY_RESPONSE",
  "SERVICE_UNAVAILABLE",
  "QUOTA_EXHAUSTED",
  "RATE_LIMITED",
  "SERVICE_CONFIGURATION_ERROR",
  "INTERNAL_ERROR",
];

export class ChatServiceError extends Error {
  readonly code: ChatErrorCode;

  constructor(code: ChatErrorCode) {
    super(code);
    this.name = "ChatServiceError";
    this.code = code;
  }
}

function isChatErrorCode(code: string): code is ChatErrorCode {
  return CHAT_ERROR_CODES.includes(code as ChatErrorCode);
}

function getErrorCode(status: number, response: ChatResponse): ChatErrorCode {
  const code = response.error?.code;

  if (typeof code === "string" && isChatErrorCode(code)) {
    return code;
  }

  if (status === 429) {
    return "RATE_LIMITED";
  }

  if (status >= 500) {
    return "SERVICE_UNAVAILABLE";
  }

  return "INTERNAL_ERROR";
}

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
        history: history.slice(-6),
      }),
    });
  } catch {
    throw new ChatServiceError("SERVICE_UNAVAILABLE");
  }

  let data: ChatResponse;

  try {
    data = (await response.json()) as ChatResponse;
  } catch {
    if (!response.ok) {
      throw new ChatServiceError(
        response.status >= 500 ? "SERVICE_UNAVAILABLE" : "INTERNAL_ERROR",
      );
    }

    throw new ChatServiceError("EMPTY_RESPONSE");
  }

  if (!response.ok) {
    throw new ChatServiceError(getErrorCode(response.status, data));
  }

  if (typeof data.reply !== "string" || !data.reply.trim()) {
    throw new ChatServiceError("EMPTY_RESPONSE");
  }

  return data.reply.trim();
}
