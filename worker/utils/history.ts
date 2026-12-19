import { MAX_HISTORY_MESSAGE_LENGTH, MAX_HISTORY_MESSAGES } from "../config";
import type { Locale } from "../../src/i18n/locale";
import type { ChatHistoryMessage } from "../types";

/**
 * Normalize the requested language.
 *
 * Unsupported or missing locales fall back to Spanish.
 */
export function normalizeLocale(locale: unknown): Locale {
  if (locale === "ca" || locale === "en") {
    return locale;
  }

  return "es";
}

/**
 * Validate and normalize the conversation history.
 *
 * Only user and assistant messages with non-empty string content are kept.
 * The history is limited to the most recent messages and each message is
 * truncated to prevent excessively large prompts.
 */
export function normalizeChatHistory(history: unknown): ChatHistoryMessage[] {
  if (!Array.isArray(history)) {
    return [];
  }

  return history
    .filter(
      (item): item is ChatHistoryMessage =>
        item !== null &&
        typeof item === "object" &&
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string" &&
        item.content.trim().length > 0,
    )
    .slice(-MAX_HISTORY_MESSAGES)
    .map((item) => ({
      role: item.role,
      content: item.content.slice(0, MAX_HISTORY_MESSAGE_LENGTH),
    }));
}
