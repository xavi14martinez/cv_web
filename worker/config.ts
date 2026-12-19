/**
 * Centralized configuration for the Cloudflare Worker.
 */

// Maximum accepted user message length.
export const MAX_MESSAGE_LENGTH = 2000;

// Limit conversation history to control prompt size and token consumption.
export const MAX_HISTORY_MESSAGES = 6;
export const MAX_HISTORY_MESSAGE_LENGTH = 1200;

// Maximum size of the incoming HTTP request body.
export const MAX_BODY_BYTES = 16 * 1024;

// Prevent requests to Groq from waiting indefinitely.
export const GROQ_TIMEOUT_MS = 30_000;
