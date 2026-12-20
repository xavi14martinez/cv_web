import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatServiceError, sendMessage } from "../services/aiAssistant.service";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("sendMessage", () => {
  it("sends only the latest six user messages", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ reply: "Respuesta" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", fetchMock);

    const history = [
      { role: "user" as const, content: "Usuario 1" },
      { role: "assistant" as const, content: "Asistente 1" },
      { role: "user" as const, content: "Usuario 2" },
      { role: "assistant" as const, content: "Asistente 2" },
      { role: "user" as const, content: "Usuario 3" },
      { role: "assistant" as const, content: "Asistente 3" },
      { role: "user" as const, content: "Usuario 4" },
      { role: "assistant" as const, content: "Asistente 4" },
      { role: "user" as const, content: "Usuario 5" },
      { role: "assistant" as const, content: "Asistente 5" },
      { role: "user" as const, content: "Usuario 6" },
      { role: "assistant" as const, content: "Asistente 6" },
      { role: "user" as const, content: "Usuario 7" },
      { role: "assistant" as const, content: "Asistente 7" },
    ];

    await sendMessage("Pregunta actual", "es", history);

    const requestBody = JSON.parse(fetchMock.mock.calls[0][1].body);

    expect(requestBody.history).toHaveLength(6);
    expect(requestBody.history).toEqual([
      { role: "user", content: "Usuario 2" },
      { role: "user", content: "Usuario 3" },
      { role: "user", content: "Usuario 4" },
      { role: "user", content: "Usuario 5" },
      { role: "user", content: "Usuario 6" },
      { role: "user", content: "Usuario 7" },
    ]);
  });

  it("returns the assistant reply when the request succeeds", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ reply: "Hola, soy Javier AI Assistant." }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", fetchMock);

    const result = await sendMessage("Hola", "es", []);

    expect(result).toBe("Hola, soy Javier AI Assistant.");
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("sends the selected locale and only the last six user messages", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ reply: "Resposta" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", fetchMock);

    const history = Array.from({ length: 8 }, (_, index) => ({
      role: "user" as const,
      content: `Mensaje ${index + 1}`,
    }));

    await sendMessage("Hola", "ca", history);

    const requestBody = JSON.parse(fetchMock.mock.calls[0][1].body);

    expect(requestBody.locale).toBe("ca");
    expect(requestBody.history).toHaveLength(6);
    expect(requestBody.history[0].content).toBe("Mensaje 3");
    expect(requestBody.history[5].content).toBe("Mensaje 8");
  });

  it("throws INVALID_MESSAGE when the Worker rejects the message", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ error: { code: "INVALID_MESSAGE" } }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "INVALID_MESSAGE",
    });
  });

  it("throws SERVICE_UNAVAILABLE when the network request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network error")));

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "SERVICE_UNAVAILABLE",
    });
  });

  it("throws RATE_LIMITED when the server responds with HTTP 429", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ error: {} }), {
          status: 429,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "RATE_LIMITED",
    });
  });

  it("preserves the QUOTA_EXHAUSTED error returned by the Worker", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ error: { code: "QUOTA_EXHAUSTED" } }), {
          status: 503,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "QUOTA_EXHAUSTED",
    });
  });

  it("throws EMPTY_RESPONSE when the server returns an empty reply", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ reply: "   " }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "EMPTY_RESPONSE",
    });
  });

  it("throws EMPTY_RESPONSE when the successful response is not valid JSON", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("not-json", {
          status: 200,
          headers: { "Content-Type": "text/plain" },
        }),
      ),
    );

    await expect(sendMessage("Hola", "es", [])).rejects.toBeInstanceOf(ChatServiceError);

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "EMPTY_RESPONSE",
    });
  });

  it("throws EMPTY_RESPONSE when the successful JSON response is null", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("null", {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "EMPTY_RESPONSE",
    });
  });

  it("throws EMPTY_RESPONSE when the successful JSON response is an array", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify([{ reply: "Respuesta" }]), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "EMPTY_RESPONSE",
    });
  });

  it("preserves RATE_LIMITED when the HTTP 429 response is not valid JSON", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("Too many requests", {
          status: 429,
          headers: { "Content-Type": "text/plain" },
        }),
      ),
    );

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "RATE_LIMITED",
    });
  });

  it("falls back to SERVICE_UNAVAILABLE for malformed server error payloads", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("null", {
          status: 503,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "SERVICE_UNAVAILABLE",
    });
  });

  it("does not accept unknown error codes from the server", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ error: { code: "SOME_UNKNOWN_INTERNAL_CODE" } }), {
          status: 503,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(sendMessage("Hola", "es", [])).rejects.toMatchObject({
      code: "SERVICE_UNAVAILABLE",
    });
  });
});
