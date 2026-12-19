/**
 * Application-level error codes returned by the AI Assistant API.
 *
 * Keep these values aligned with the frontend error handling.
 */
export const AI_ERROR_CODES = {
  INVALID_MESSAGE: "INVALID_MESSAGE",
  INVALID_REQUEST: "INVALID_REQUEST",
  RATE_LIMITED: "RATE_LIMITED",
  SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE",
  SERVICE_CONFIGURATION_ERROR: "SERVICE_CONFIGURATION_ERROR",
  QUOTA_EXHAUSTED: "QUOTA_EXHAUSTED",
  EMPTY_RESPONSE: "EMPTY_RESPONSE",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

export type AIErrorCode = (typeof AI_ERROR_CODES)[keyof typeof AI_ERROR_CODES];
