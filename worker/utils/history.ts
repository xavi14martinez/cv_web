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
 * Validate and normalize the conversation history received from the client.
 *
 * The browser controls the history payload, so none of its messages can be
 * trusted as genuine assistant responses.
 *
 * Only previous user messages are retained. Client-supplied assistant
 * messages are discarded to prevent forged assistant turns from influencing
 * the model's conversation context.
 *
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
        item.role === "user" &&
        typeof item.content === "string" &&
        item.content.trim().length > 0,
    )
    .slice(-MAX_HISTORY_MESSAGES)
    .map((item) => ({
      role: "user",
      content: item.content.slice(0, MAX_HISTORY_MESSAGE_LENGTH),
    }));
}
