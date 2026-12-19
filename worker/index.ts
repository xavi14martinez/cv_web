import type { Env } from "./types";

import { jsonError } from "./utils/http-response";
import { handleChatRequest } from "./handlers/chat.handler";

// -----------------------------------------------------------------------------
// Request routing
// -----------------------------------------------------------------------------

/**
 * Check whether the request targets the AI chat endpoint.
 */
function isChatRequest(request: Request): boolean {
  const url = new URL(request.url);
  return url.pathname === "/api/chat";
}

// -----------------------------------------------------------------------------
// API security headers
// -----------------------------------------------------------------------------

/**
 * Add security headers to every API response.
 *
 * These headers prevent caching, MIME sniffing and embedding the API response
 * in frames. They are applied centrally to successful and failed responses.
 */
function addApiSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);

  headers.set("Cache-Control", "no-store");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Referrer-Policy", "no-referrer");
  headers.set(
    "Content-Security-Policy",
    "default-src 'none'; frame-ancestors 'none'",
  );

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// -----------------------------------------------------------------------------
// Cloudflare Worker entry point
// -----------------------------------------------------------------------------

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    // Serve static frontend assets for every route except the chat endpoint.
    if (!isChatRequest(request)) {
      return env.ASSETS.fetch(request);
    }

    let response: Response;

    try {
      response = await handleChatRequest(request, env);
    } catch (error) {
      // Log unexpected errors without exposing internal details to visitors.
      console.error("AI Assistant internal error:", error);
      response = jsonError("INTERNAL_ERROR", 500);
    }

    return addApiSecurityHeaders(response);
  },
};
