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
// Cloudflare Worker entry point
// -----------------------------------------------------------------------------

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    // Serve static frontend assets for every route except the chat endpoint.
    if (!isChatRequest(request)) {
      return env.ASSETS.fetch(request);
    }

    try {
      return await handleChatRequest(request, env);
    } catch (error) {
      // Log unexpected errors without exposing internal details to visitors.
      console.error("AI Assistant internal error:", error);
      return jsonError("INTERNAL_ERROR", 500);
    }
  },
};
