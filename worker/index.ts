import { profiles } from "../src/data/profile";
import { buildAIKnowledge } from "../src/data/ai-knowledge";
import type { Locale } from "../src/i18n/locale";

interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
  GROQ_API_KEY: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat") {
      if (request.method !== "POST") {
        return Response.json({ error: "Method not allowed" }, { status: 405 });
      }

      if (!env.GROQ_API_KEY) {
        return Response.json(
          { error: "AI service not configured" },
          { status: 500 },
        );
      }

      try {
        const body = (await request.json()) as {
          message?: string;
          locale?: Locale;
          history?: {
            role: "user" | "assistant";
            content: string;
          }[];
        };

        const message = body.message?.trim();

        if (!message || message.length > 2000) {
          return Response.json({ error: "Invalid message" }, { status: 400 });
        }

        const locale: Locale =
          body.locale === "ca" || body.locale === "en" ? body.locale : "es";

        const knowledge = buildAIKnowledge(profiles[locale]);

        const history = Array.isArray(body.history)
          ? body.history
              .filter(
                (item) =>
                  (item.role === "user" || item.role === "assistant") &&
                  typeof item.content === "string" &&
                  item.content.trim().length > 0,
              )
              .slice(-10)
              .map((item) => ({
                role: item.role,
                content: item.content.slice(0, 2000),
              }))
          : [];

        const groqResponse = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${env.GROQ_API_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "openai/gpt-oss-20b",
              messages: [
                {
                  role: "system",
                  content: `
              Eres Xavi AI Assistant, el asistente virtual del portfolio profesional de Xavi Martinez.
              
              Tu función principal es responder preguntas sobre su trayectoria, experiencia, formación, conocimientos técnicos, proyectos y liderazgo.
              
              Utiliza exclusivamente la información del perfil proporcionado para responder preguntas sobre Xavi.
              No inventes experiencias, empresas, tecnologías, responsabilidades ni titulaciones.
              Si no tienes información suficiente, dilo claramente.
              
              Responde inicialmente en el idioma seleccionado en el portfolio:
              ${locale === "ca" ? "catalán" : locale === "en" ? "inglés" : "español"}.
              
              Si el visitante cambia explícitamente de idioma durante la conversación,
              adáptate al nuevo idioma.
              
              Mantén un tono profesional, cercano y natural. Sé conciso y evita respuestas genéricas.
              
              INFORMACIÓN DEL PORTFOLIO:
              
              ${knowledge}
              `,
                },
                ...history,
                {
                  role: "user",
                  content: message,
                },
              ],
              temperature: 0.6,
              max_completion_tokens: 500,
              include_reasoning: false,
              stream: false,
            }),
          },
        );

        if (!groqResponse.ok) {
          return Response.json(
            { error: "AI service unavailable" },
            { status: 502 },
          );
        }

        const data = (await groqResponse.json()) as {
          choices?: {
            message?: {
              content?: string;
            };
          }[];
        };

        const reply = data.choices?.[0]?.message?.content;

        if (!reply) {
          return Response.json({ error: "Empty AI response" }, { status: 502 });
        }

        return Response.json({ reply });
      } catch {
        return Response.json(
          { error: "Internal server error" },
          { status: 500 },
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};
