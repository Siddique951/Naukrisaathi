"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/components/language-provider";

type ApiResponse =
  | { optimizedCv: string }
  | {
      error: string;
    };

export default function CvOptimizerPage() {
  const { language, text } = useLanguage();
  const t = text.cvOptimizer;

  const [companyName, setCompanyName] = useState("");
  const [cv, setCv] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [optimizedCv, setOptimizedCv] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const canSubmit = useMemo(() => {
    return companyName.trim().length > 0 && cv.trim().length > 0 && jobDescription.trim().length > 0;
  }, [companyName, cv, jobDescription]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOptimizedCv("");
    setIsCopied(false);

    if (!canSubmit) {
      setError(t.errorMissingFields);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/optimize-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          cv,
          jobDescription,
          language,
        }),
      });

      const data = (await res.json()) as ApiResponse;
      if (!res.ok) {
        setError("error" in data ? data.error : t.errorGeneric);
        return;
      }

      if (!("optimizedCv" in data) || !data.optimizedCv) {
        setError(t.errorGeneric);
        return;
      }

      setOptimizedCv(data.optimizedCv);
    } catch {
      setError(t.errorGeneric);
    } finally {
      setIsLoading(false);
    }
  }

  async function onCopy() {
    if (!optimizedCv) return;
    try {
      await navigator.clipboard.writeText(optimizedCv);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 1200);
    } catch {
      // ignore
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <section className="max-w-3xl space-y-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {t.title}
        </h1>
        <p className="text-base leading-relaxed text-slate-600">{t.subtitle}</p>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-800">{t.companyLabel}</label>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder={t.companyPlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-800">{t.cvLabel}</label>
              <textarea
                value={cv}
                onChange={(e) => setCv(e.target.value)}
                placeholder={t.cvPlaceholder}
                rows={9}
                className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-800">{t.jdLabel}</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder={t.jdPlaceholder}
                rows={9}
                className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            {error ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? t.loadingButton : t.submitButton}
            </button>
          </div>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-base font-semibold text-slate-900">{t.resultTitle}</h2>
            <button
              type="button"
              onClick={onCopy}
              disabled={!optimizedCv}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-400 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isCopied ? t.copiedButton : t.copyButton}
            </button>
          </div>

          <div className="mt-4">
            {optimizedCv ? (
              <pre className="max-h-[520px] whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
                {optimizedCv}
              </pre>
            ) : (
              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                {language === "hinglish"
                  ? "Result yahin dikhega. Pehle details paste karke optimize karo."
                  : "Your optimized CV will show up here after you submit the form."}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

