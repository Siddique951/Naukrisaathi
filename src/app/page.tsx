"use client";

import { useLanguage } from "@/components/language-provider";

export default function Home() {
  const { text } = useLanguage();

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col justify-center px-4 py-12 sm:px-6">
      <section className="max-w-3xl space-y-6">
        <p className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
          {text.hero.badge}
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {text.hero.heading}
        </h1>
        <p className="text-lg leading-relaxed text-slate-600">{text.hero.subtitle}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
            {text.hero.primaryButton}
          </button>
          <button className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900">
            {text.hero.secondaryButton}
          </button>
        </div>
      </section>
    </main>
  );
}
