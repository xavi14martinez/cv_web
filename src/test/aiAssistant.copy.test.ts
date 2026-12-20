import { describe, expect, it } from "vitest";
import { messages } from "../i18n/copy";
import type { Locale } from "../i18n/locale";

describe("AI assistant error messages", () => {
  const locales: Locale[] = ["es", "ca", "en"];

  it.each(locales)("provides all error messages in %s", (locale) => {
    const copy = messages[locale].aiAssistant;

    expect(copy.error).toBeTruthy();
    expect(copy.emptyResponse).toBeTruthy();
    expect(copy.serviceUnavailable).toBeTruthy();
    expect(copy.quotaExhausted).toBeTruthy();
    expect(copy.rateLimited).toBeTruthy();
    expect(copy.serviceError).toBeTruthy();
  });

  it.each(locales)("uses a distinct message for rate limits in %s", (locale) => {
    const copy = messages[locale].aiAssistant;

    expect(copy.rateLimited).not.toBe(copy.serviceError);
    expect(copy.rateLimited).not.toBe(copy.quotaExhausted);
  });

  it.each(locales)(
    "distinguishes exhausted quota from internal errors in %s",
    (locale) => {
      const copy = messages[locale].aiAssistant;

      expect(copy.quotaExhausted).not.toBe(copy.serviceError);
      expect(copy.quotaExhausted).not.toBe(copy.serviceUnavailable);
    },
  );

  it.each(locales)(
    "uses the internal error message for technical failures in %s",
    (locale) => {
      const copy = messages[locale].aiAssistant;

      expect(copy.emptyResponse).toBe(copy.serviceError);
      expect(copy.serviceUnavailable).toBe(copy.serviceError);
    },
  );

  it("provides the expected Spanish error messages", () => {
    const copy = messages.es.aiAssistant;

    expect(copy.emptyResponse).toContain("ERROR INTERNO");
    expect(copy.serviceError).toContain("ERROR INTERNO");
    expect(copy.quotaExhausted).toContain("tokens");
    expect(copy.rateLimited).toContain("demasiado seguidas");
  });

  it("provides the expected Catalan error messages", () => {
    const copy = messages.ca.aiAssistant;

    expect(copy.emptyResponse).toContain("ERROR INTERN");
    expect(copy.serviceError).toContain("ERROR INTERN");
    expect(copy.quotaExhausted).toContain("tokens");
    expect(copy.rateLimited).toContain("massa seguides");
  });

  it("provides the expected English error messages", () => {
    const copy = messages.en.aiAssistant;

    expect(copy.emptyResponse).toContain("INTERNAL ERROR");
    expect(copy.serviceError).toContain("INTERNAL ERROR");
    expect(copy.quotaExhausted).toContain("tokens");
    expect(copy.rateLimited).toContain("too quickly");
  });
});
