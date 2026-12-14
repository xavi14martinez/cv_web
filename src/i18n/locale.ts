export const locales = ["es", "ca", "en"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string | null): value is Locale {
  return value !== null && locales.includes(value as Locale);
}
