import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppCta } from "@/components/AppCta";
import { LangSwitcher } from "@/components/LangSwitcher";
import { Bidi } from "@/components/Rich";
import { CORE_TERMS } from "@/content/i18n/core-terms";
import { LOCALES, getLocaleContent, isLocale, pageMetadata, pagePath } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata(lang, "uk-legal-glossary");
}

export default async function Glossary({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = getLocaleContent(lang);
  const g = c.glossary;
  const rtl = c.dir === "rtl";
  const en = new Map(CORE_TERMS.map((t) => [t.id, t.en]));
  const rows = g.entries.map((e) => ({ ...e, en: en.get(e.id) ?? e.id }));
  const inLanguage = lang === "zh" ? "zh-Hans" : lang;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: g.h1,
    description: g.description,
    inLanguage,
    url: `${SITE_URL}${pagePath(lang, "uk-legal-glossary")}`,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    hasDefinedTerm: rows.map((r) => ({
      "@type": "DefinedTerm",
      name: r.en,
      description: `${r.term}. ${r.note}`,
      inLanguage,
      termCode: r.id,
    })),
  };

  return (
    <article className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LangSwitcher current={lang} kind="uk-legal-glossary" label={c.ui.languageLabel} />
      <h1 className="mt-8 text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900 text-balance"><Bidi text={g.h1} rtl={rtl} /></h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone-600"><Bidi text={g.standfirst} rtl={rtl} /></p>
      <div className="mt-4 max-w-3xl space-y-3 text-stone-700 leading-relaxed">
        {g.howToUse.map((p, i) => (
          <p key={i}><Bidi text={p} rtl={rtl} /></p>
        ))}
        <p className="text-sm text-stone-500"><Bidi text={c.ui.glossaryTableNote} rtl={rtl} /></p>
        <p className="text-sm">
          <Link href={pagePath(lang, "dpsi-law-guide")} className="text-teal-700 underline underline-offset-3 hover:text-teal-900">
            {g.guideLink}
          </Link>
        </p>
      </div>

      <table className="mt-8 block w-full border-collapse text-start sm:table">
        <thead className="sr-only sm:not-sr-only">
          <tr className="bg-stone-100 text-sm text-stone-900">
            <th scope="col" className="w-1/4 px-3 py-2.5 text-start font-semibold">{c.ui.colEnglish}</th>
            <th scope="col" className="w-1/3 px-3 py-2.5 text-start font-semibold">{c.ui.colTerm}</th>
            <th scope="col" className="px-3 py-2.5 text-start font-semibold">{c.ui.colNote}</th>
          </tr>
        </thead>
        <tbody className="block sm:table-row-group">
          {rows.map((r) => (
            <tr
              key={r.id}
              id={r.id}
              className="mb-3 block scroll-mt-20 rounded-xl border border-stone-200 bg-white p-4 sm:mb-0 sm:table-row sm:rounded-none sm:border-0 sm:border-b sm:bg-transparent sm:p-0"
            >
              <th
                scope="row"
                className="block text-start text-base font-semibold text-stone-900 sm:table-cell sm:px-3 sm:py-3 sm:align-top"
              >
                <span lang="en-GB" className="term-en inline-block">{r.en}</span>
              </th>
              <td className="mt-1 block text-stone-900 sm:table-cell sm:px-3 sm:py-3 sm:align-top"><Bidi text={r.term} rtl={rtl} /></td>
              <td className="mt-1 block text-sm leading-relaxed text-stone-600 sm:table-cell sm:px-3 sm:py-3 sm:align-top">
                <Bidi text={r.note} rtl={rtl} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mx-auto max-w-3xl">
        <AppCta title={g.ctaTitle} body={g.ctaBody} button={c.ui.ctaButton} />
      </div>
    </article>
  );
}
