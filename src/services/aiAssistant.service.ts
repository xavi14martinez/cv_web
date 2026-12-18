import type { Locale } from "../i18n/locale";

interface ChatResponse {
  reply: string;
}

export async function sendMessage(message: string, locale: Locale): Promise<string> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      locale,
    }),
  });

  if (!response.ok) {
    throw new Error("No se ha podido obtener una respuesta del asistente.");
  }

  const data: ChatResponse = await response.json();
  return data.reply;
}
