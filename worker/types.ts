import type { Locale } from "../src/i18n/locale";

export interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
  GROQ_API_KEY: string;
  RATE_LIMITER: RateLimit;
}

export interface ChatHistoryMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequestBody {
  message?: string;
  locale?: Locale;
  history?: ChatHistoryMessage[];
}

export interface ParsedChatRequest {
  message: string;
  locale: Locale;
  history: ChatHistoryMessage[];
}

export interface GroqErrorPayload {
  error?: {
    message?: string;
    type?: string;
    code?: string;
  };
}

export interface GroqResponsePayload {
  choices?: {
    message?: {
      content?: string | null;
    };
  }[];
}

export type AIErrorCode =
  | "EMPTY_RESPONSE"
  | "SERVICE_UNAVAILABLE"
  | "QUOTA_EXHAUSTED"
  | "RATE_LIMITED"
  | "SERVICE_CONFIGURATION_ERROR"
  | "INTERNAL_ERROR";
