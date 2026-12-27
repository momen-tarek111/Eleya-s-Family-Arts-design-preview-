import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import arCommon from "./locales/ar/common.json";
import enCommon from "./locales/en/common.json";

export type AppLanguage = "en" | "ar";

const LANG_STORAGE_KEY = "eleyas-lang";

export const getInitialLanguage = (): AppLanguage => {
  if (typeof window === "undefined") {
    return "en";
  }

  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY) === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
};

export const applyDocumentLanguage = (lang: AppLanguage): void => {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors in restricted private browsing modes.
  }
};

const initialLang = getInitialLanguage();

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enCommon },
    ar: { translation: arCommon },
  },
  lng: initialLang,
  fallbackLng: "en",
  returnEmptyString: false,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
