"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { LanguageToggle } from "@/components/language-toggle";

export function Navbar() {
  const { text } = useLanguage();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex flex-col">
          <Link href="/" className="text-xl font-bold tracking-tight text-slate-900">
            Naukri<span className="text-blue-600">Saathi</span>
          </Link>
          <span className="text-xs text-slate-500">{text.navbar.subtitle}</span>
        </div>
        <LanguageToggle />
      </nav>
    </header>
  );
}
