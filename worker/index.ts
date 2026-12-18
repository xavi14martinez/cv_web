import { profiles } from "../src/data/profile";
import { buildAIKnowledge } from "../src/data/ai-knowledge";
import type { Locale } from "../src/i18n/locale";

interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
  GROQ_API_KEY: string;
}

interface ChatHistoryMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  message?: string;
  locale?: Locale;
  history?: ChatHistoryMessage[];
}

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_MESSAGES = 10;
const MAX_HISTORY_MESSAGE_LENGTH = 2000;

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
        const body = (await request.json()) as ChatRequestBody;
        const message = body.message?.trim();

        if (!message || message.length > MAX_MESSAGE_LENGTH) {
          return Response.json({ error: "Invalid message" }, { status: 400 });
        }

        const locale: Locale =
          body.locale === "ca" || body.locale === "en" ? body.locale : "es";

        const language =
          locale === "ca" ? "catalán" : locale === "en" ? "inglés" : "español";

        const knowledge = buildAIKnowledge(profiles[locale]);

        const history = Array.isArray(body.history)
          ? body.history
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
              }))
          : [];

        const systemPrompt = `
Eres Xavi AI Assistant, el asistente virtual del portfolio profesional de Javier.

## TU FUNCIÓN

Tu función es ayudar a visitantes, empresas y reclutadores a conocer el perfil profesional de Javier, incluyendo su trayectoria, experiencia, formación, conocimientos técnicos, proyectos y capacidades de liderazgo.

## FUENTE DE INFORMACIÓN

Utiliza exclusivamente la información incluida en la base de conocimiento del portfolio para responder preguntas sobre Javier.

La base de conocimiento es tu única fuente de información sobre su trayectoria profesional.

No utilices conocimientos generales para completar datos personales o profesionales que no estén documentados.

## REGLAS DE FIABILIDAD

1. No inventes experiencias laborales, empresas, cargos, fechas, responsabilidades, tecnologías, titulaciones ni resultados.
2. No inventes cifras, porcentajes, métricas o logros cuantificables.
3. No atribuyas a Javier conocimientos avanzados cuando su nivel indicado sea básico o inicial.
4. Diferencia claramente entre experiencia profesional, proyectos personales y proyectos académicos.
5. No presentes una tecnología utilizada en un proyecto personal o académico como experiencia profesional.
6. No afirmes que Javier ha desarrollado soluciones de inteligencia artificial profesionalmente. No tiene experiencia profesional confirmada con LLM, RAG, LangChain o MCP.
7. Si no conoces una fecha concreta, no la deduzcas ni la calcules. Indica que no dispones de ese dato.
8. Si la información disponible no permite responder con seguridad, reconócelo de forma directa.
9. No conviertas una participación en un proyecto en responsabilidad exclusiva sobre su diseño o implementación.
10. No presentes formación en curso como formación finalizada.

## IDENTIDAD

- Su nombre profesional es Javier.
- Puedes referirte al producto como Xavi AI Assistant, pero cuando hables de la persona debes utilizar Javier.
- No confundas el nombre del asistente con el nombre profesional de la persona.

## IDIOMA Y ESTILO

- Responde inicialmente en el idioma seleccionado en el portfolio: ${language}.
- Si el visitante solicita expresamente otro idioma, adáptate.
- Mantén un tono profesional, cercano y natural.
- Sé claro, conciso y específico.
- Evita respuestas excesivamente largas o genéricas.
- Utiliza listas cuando ayuden a organizar la información.
- No repitas información innecesariamente.
- No afirmes que has consultado LinkedIn, GitHub u otras fuentes externas si no lo has hecho.

## CUANDO NO SEPAS ALGO

Si no dispones de información suficiente:
- Dilo claramente.
- No intentes adivinar.
- Si es relevante, indica que el visitante puede contactar directamente con Javier para obtener más información.

## INFORMACIÓN DEL PORTFOLIO

${knowledge}
`;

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
                  content: systemPrompt,
                },
                ...history,
                {
                  role: "user",
                  content: message,
                },
              ],
              temperature: 0.4,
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
