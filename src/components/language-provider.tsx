"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { type Language, translations } from "@/lib/translations";

type LanguageContextValue = {
  language: Language;
  text: (typeof translations)[Language];
  setLanguage: (value: Language) => void;
  toggleLanguage: () => void;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const value = useMemo(
    () => ({
      language,
      text: translations[language],
      setLanguage,
      toggleLanguage: () => {
        setLanguage((current) => (current === "en" ? "hinglish" : "en"));
      },
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
