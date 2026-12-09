import type { Metadata } from "next";
import Link from "next/link";
import { allLocaleContent, pagePath } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "DPSI Law guides in your language",
  description:
    "A DPSI Law exam guide and a bilingual UK legal glossary in Polish, Romanian, Arabic, Farsi, Urdu, Turkish, Spanish and Mandarin.",
  alternates: { canonical: "/guides-in-your-language" },
};

export default function Hub() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900">Guides in your language</h1>
      <p className="mt-4 text-lg leading-relaxed text-stone-600">
        Each language has a DPSI Law exam guide and a glossary of UK criminal court and police terms. They are
        written for candidates who know the subject in one language and need to meet it in English.
      </p>
      <ul className="mt-10 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
        {allLocaleContent().map((c) => (
          <li key={c.lang} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <span lang={c.lang === "zh" ? "zh-Hans" : c.lang} className="text-lg font-medium text-stone-900">
              {c.nativeName}
            </span>
            <span className="flex gap-5 text-sm">
              <Link
                href={pagePath(c.lang, "dpsi-law-guide")}
                hrefLang={c.lang}
                className="text-teal-700 underline underline-offset-3 hover:text-teal-900"
              >
                Exam guide
              </Link>
              <Link
                href={pagePath(c.lang, "uk-legal-glossary")}
                hrefLang={c.lang}
                className="text-teal-700 underline underline-offset-3 hover:text-teal-900"
              >
                Glossary
              </Link>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-stone-500">
        Prefer English? Start with <Link href="/blog" className="underline underline-offset-2">the blog</Link>.
      </p>
    </div>
  );
}
