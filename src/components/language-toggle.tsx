"use client";

import { useLanguage } from "@/components/language-provider";

export function LanguageToggle() {
  const { language, toggleLanguage, text } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-400 hover:text-slate-900"
      aria-label={text.navbar.toggleAriaLabel}
    >
      {language === "en" ? "English" : text.navbar.languageButton}
    </button>
  );
}
