"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Dictionary, Locale } from "./types";
import { en } from "./en";
import { ne } from "./ne";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: en,
});

const STORAGE_KEY = "sau_locale";

export function LanguageProvider({
  children,
  initialLocale = "en",
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ne") {
        document.documentElement.lang = saved;
        if (saved !== initialLocale) {
          queueMicrotask(() => setLocaleState(saved));
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [initialLocale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.cookie = `${STORAGE_KEY}=${next}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = next;
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: locale === "ne" ? ne : en }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
