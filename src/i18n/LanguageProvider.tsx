import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { profiles, type Profile } from "../data/profile";
import { messages, type Copy } from "./copy";
import { isLocale, type Locale } from "./locale";

const STORAGE_KEY = "locale";

type I18nValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  profile: Profile;
  copy: Copy;
};

const LanguageContext = createContext<I18nValue | null>(null);

function readLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // Storage can be unavailable in private browsing.
  }
  return "es";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore persistence failures.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = messages[locale].documentTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", messages[locale].documentDescription);
  }, [locale]);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      setLocale,
      profile: profiles[locale],
      copy: messages[locale],
    }),
    [locale, setLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useI18n must be used within LanguageProvider");
  }
  return value;
}
