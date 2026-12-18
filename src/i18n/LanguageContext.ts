import { createContext } from "react";
import type { Profile } from "../data/profile";
import type { Copy } from "./copy";
import type { Locale } from "./locale";

export type I18nValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  profile: Profile;
  copy: Copy;
};

export const LanguageContext = createContext<I18nValue | null>(null);
