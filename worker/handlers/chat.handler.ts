import { profiles } from "../../src/data/profile";
import { buildAIKnowledge } from "../../src/data/ai-knowledge";

import { MAX_MESSAGE_LENGTH } from "../config";

import type { Env, ParsedChatRequest } from "../types";

import { parseRequestBody, validateRequest } from "../utils/request";

import { normalizeChatHistory, normalizeLocale } from "../utils/history";

import { jsonError } from "../utils/http-response";

import { buildSystemPrompt } from "../services/prompt.service";

import { handleGroqResponse, requestGroq } from "../services/groq.service";
import { AI_ERROR_CODES } from "../errors";

// -----------------------------------------------------------------------------
// Request parsing
// -----------------------------------------------------------------------------

/**
 * Parse and validate the chat request body.
 *
 * Validate the top-level JSON structure and message type before accessing
 * request properties. Normalize the locale and conversation history.
 */
async function parseChatRequest(
  request: Request,
): Promise<ParsedChatRequest | Response> {
  const body = await parseRequestBody(request);

  if (body instanceof Response) {
    return body;
  }

  // The request body must be a JSON object, not null, an array or a primitive.
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return jsonError(AI_ERROR_CODES.INVALID_MESSAGE, 400);
  }

  const requestBody = body as Record<string, unknown>;
  const rawMessage = requestBody.message;

  // Only non-empty string messages are accepted.
  if (typeof rawMessage !== "string") {
    return jsonError(AI_ERROR_CODES.INVALID_MESSAGE, 400);
  }

  const message = rawMessage.trim();

  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return jsonError(AI_ERROR_CODES.INVALID_MESSAGE, 400);
  }

  return {
    message,
    locale: normalizeLocale(requestBody.locale),
    history: normalizeChatHistory(requestBody.history),
  };
}

// -----------------------------------------------------------------------------
// Rate limiting
// -----------------------------------------------------------------------------

/**
 * Check the requester's rate limit before processing the message.
 *
 * Fail closed: reject requests if the rate limiter is unavailable.
 */
async function checkRateLimit(
  request: Request,
  env: Env,
): Promise<Response | null> {
  const clientIp =
    request.headers.get("cf-connecting-ip") ?? "local-development";

  try {
    const { success } = await env.RATE_LIMITER.limit({
      key: clientIp,
    });

    if (!success) {
      return jsonError(AI_ERROR_CODES.RATE_LIMITED, 429, 60);
    }

    return null;
  } catch (error) {
    console.error("Rate limiter unavailable:", error);
    return jsonError(AI_ERROR_CODES.SERVICE_UNAVAILABLE, 503, 30);
  }
}

// -----------------------------------------------------------------------------
// Chat handler
// -----------------------------------------------------------------------------

/**
 * Handle the complete AI chat workflow.
 *
 * This handler coordinates request validation, rate limiting, prompt
 * generation and the external Groq API request.
 */
export async function handleChatRequest(
  request: Request,
  env: Env,
): Promise<Response> {
  // Validate the request before performing external operations.
  const validationError = validateRequest(request, env);

  if (validationError) {
    return validationError;
  }

  // Reject requests that exceed the configured rate limit.
  const rateLimitError = await checkRateLimit(request, env);

  if (rateLimitError) {
    return rateLimitError;
  }

  // Parse and validate the user's message, locale and conversation history.
  const parsedRequest = await parseChatRequest(request);

  if (parsedRequest instanceof Response) {
    return parsedRequest;
  }

  const { message, locale, history } = parsedRequest;

  // Build a question-specific knowledge context to reduce unnecessary tokens.
  // The complete source knowledge remains available for other questions.
  const knowledge = buildAIKnowledge(profiles[locale], message);

  // Generate the system prompt using the locale and selected profile knowledge.
  const systemPrompt = buildSystemPrompt(locale, knowledge);

  // Send the conversation to Groq and propagate client cancellation.
  const groqResponse = await requestGroq(
    env,
    systemPrompt,
    history,
    message,
    request.signal,
  );

  if (!groqResponse) {
    return jsonError(AI_ERROR_CODES.SERVICE_UNAVAILABLE, 503);
  }

  // Convert the provider response into the format expected by the frontend.
  return handleGroqResponse(groqResponse);
}
