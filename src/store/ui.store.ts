import { create } from "zustand";

import i18n, {
  applyDocumentLanguage,
  getInitialLanguage,
  type AppLanguage,
} from "../i18n/index.js";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const THEME_STORAGE_KEY = "eleyas-theme";

const resolveTheme = (preference: ThemePreference): ResolvedTheme => {
  if (preference === "light" || preference === "dark") {
    return preference;
  }

  if (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
};

const getInitialThemePreference = (): ThemePreference => {
  if (typeof window === "undefined") {
    return "system";
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);

    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }

    return "system";
  } catch {
    return "system";
  }
};

const applyThemeAttribute = (resolved: ResolvedTheme): void => {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.setAttribute("data-theme", resolved);

  const meta = document.querySelector('meta[name="theme-color"]');

  if (meta) {
    meta.setAttribute("content", resolved === "dark" ? "#0D1216" : "#F6F4EE");
  }
};

interface UiState {
  themePreference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  lang: AppLanguage;
  cartDrawerOpen: boolean;
  mobileMenuOpen: boolean;
  setThemePreference: (preference: ThemePreference) => void;
  toggleTheme: () => void;
  setLanguage: (lang: AppLanguage) => void;
  toggleLanguage: () => void;
  setCartDrawerOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
}

const initialThemePreference = getInitialThemePreference();
const initialResolvedTheme = resolveTheme(initialThemePreference);
const initialLang = getInitialLanguage();

export const useUiStore = create<UiState>((set, get) => ({
  themePreference: initialThemePreference,
  resolvedTheme: initialResolvedTheme,
  lang: initialLang,
  cartDrawerOpen: false,
  mobileMenuOpen: false,

  setThemePreference: (preference) => {
    const resolved = resolveTheme(preference);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      // Ignore storage failures.
    }

    applyThemeAttribute(resolved);
    set({ themePreference: preference, resolvedTheme: resolved });
  },

  toggleTheme: () => {
    const next: ResolvedTheme = get().resolvedTheme === "dark" ? "light" : "dark";
    get().setThemePreference(next);
  },

  setLanguage: (lang) => {
    applyDocumentLanguage(lang);
    void i18n.changeLanguage(lang);
    set({ lang });
  },

  toggleLanguage: () => {
    const next: AppLanguage = get().lang === "ar" ? "en" : "ar";
    get().setLanguage(next);
  },

  setCartDrawerOpen: (open) => set({ cartDrawerOpen: open }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
}));
