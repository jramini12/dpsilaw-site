import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppCta } from "@/components/AppCta";
import { LangSwitcher } from "@/components/LangSwitcher";
import { Bidi, Rich } from "@/components/Rich";
import { LOCALES, getLocaleContent, isLocale, pageMetadata, pagePath } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}
export const dynamicParams = false;

const MODIFIED = "2026-12-09";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata(lang, "dpsi-law-guide");
}

export default async function Guide({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = getLocaleContent(lang);
  const g = c.guide;
  const rtl = c.dir === "rtl";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.h1,
    description: g.description,
    inLanguage: lang === "zh" ? "zh-Hans" : lang,
    dateModified: MODIFIED,
    mainEntityOfPage: `${SITE_URL}${pagePath(lang, "dpsi-law-guide")}`,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/about` },
  };

  return (
    <article className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LangSwitcher current={lang} kind="dpsi-law-guide" label={c.ui.languageLabel} />
      <h1 className="mt-8 text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900 text-balance"><Bidi text={g.h1} rtl={rtl} /></h1>
      <p className="mt-4 text-lg leading-relaxed text-stone-600"><Bidi text={g.standfirst} rtl={rtl} /></p>
      <p className="mt-3 text-sm text-stone-500">
        {c.ui.updated}: <time dateTime={MODIFIED}>{MODIFIED}</time>
      </p>

      <div className="post-body mt-10">
        {g.sections.map((s) => (
          <section key={s.id} aria-labelledby={s.id}>
            <h2 id={s.id}><Bidi text={s.heading} rtl={rtl} /></h2>
            {s.paragraphs.map((p, i) => (
              <p key={i} className="mt-4 first:mt-4">
                <Rich text={p} rtl={rtl} />
              </p>
            ))}
            {s.list && (
              <ul className="mt-4">
                {s.list.map((li, i) => (
                  <li key={i}>
                    <Rich text={li} rtl={rtl} />
                  </li>
                ))}
              </ul>
            )}
            {s.after && (
              <p className="mt-4">
                <Rich text={s.after} rtl={rtl} />
              </p>
            )}
          </section>
        ))}
        <p>
          <Link href={pagePath(lang, "uk-legal-glossary")}>{g.glossaryLink}</Link>
        </p>
      </div>

      <AppCta title={g.ctaTitle} body={g.ctaBody} button={c.ui.ctaButton} />
    </article>
  );
}
