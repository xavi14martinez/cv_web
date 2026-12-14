export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string | null): value is Locale {
  return value === "es" || value === "en";
}
