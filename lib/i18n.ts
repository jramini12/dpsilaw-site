import type { Metadata } from "next";
import pl from "@/content/i18n/pl";
import ro from "@/content/i18n/ro";
import ar from "@/content/i18n/ar";
import fa from "@/content/i18n/fa";
import ur from "@/content/i18n/ur";
import tr from "@/content/i18n/tr";
import es from "@/content/i18n/es";
import zh from "@/content/i18n/zh";
import { LOCALES, type Locale, type LocaleContent } from "@/content/i18n/types";

export { LOCALES };
export type { Locale, LocaleContent };

const CONTENT: Record<Locale, LocaleContent> = { pl, ro, ar, fa, ur, tr, es, zh };

export type PageKind = "dpsi-law-guide" | "uk-legal-glossary";
export const PAGE_KINDS: PageKind[] = ["dpsi-law-guide", "uk-legal-glossary"];

/** English hub that every intl page uses as its x-default. */
export const HUB_PATH = "/guides-in-your-language";

export const APP_STORE_LINK = "https://apps.apple.com/app/id6759697681";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getLocaleContent(lang: Locale): LocaleContent {
  return CONTENT[lang];
}

export function allLocaleContent(): LocaleContent[] {
  return LOCALES.map((l) => CONTENT[l]);
}

export function pagePath(lang: Locale, kind: PageKind): string {
  return `/${lang}/${kind}`;
}

/** hreflang map for one page kind: all 8 locales plus x-default pointing at the English hub. */
export function languageAlternates(kind: PageKind): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of LOCALES) map[l === "zh" ? "zh-Hans" : l] = pagePath(l, kind);
  map["x-default"] = HUB_PATH;
  return map;
}

export function pageMetadata(lang: Locale, kind: PageKind): Metadata {
  const c = CONTENT[lang];
  const page = kind === "dpsi-law-guide" ? c.guide : c.glossary;
  const url = pagePath(lang, kind);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url, languages: languageAlternates(kind) },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      type: kind === "dpsi-law-guide" ? "article" : "website",
      locale: c.ogLocale,
      siteName: "DPSI Law: Interpreter Prep",
    },
  };
}
