import type { Locale } from "../i18n/locale";

export interface ChatHistoryMessage {
  role: "assistant" | "user";
  content: string;
}

interface ChatResponse {
  reply: string;
}

export async function sendMessage(
  message: string,
  locale: Locale,
  history: ChatHistoryMessage[],
): Promise<string> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      locale,
      history: history.slice(-10),
    }),
  });

  if (!response.ok) {
    throw new Error("No se ha podido obtener una respuesta del asistente.");
  }

  const data: ChatResponse = await response.json();
  return data.reply;
}
