export const LOCALES = ["pl", "ro", "ar", "fa", "ur", "tr", "es", "zh"] as const;
export type Locale = (typeof LOCALES)[number];

export interface GuideSection {
  /** Anchor id, kebab-case ASCII. */
  id: string;
  heading: string;
  /** Plain-text paragraphs. Use [[text]] around words that need bold. No HTML, no markdown. */
  paragraphs: string[];
  /** Optional bullet list shown after the paragraphs. */
  list?: string[];
  /** Optional closing paragraph shown after the list. */
  after?: string;
}

export interface GlossaryEntry {
  /** One of the ids in core-terms.ts. */
  id: string;
  /** Natural equivalent (or, for UK-only institutions, a short explanation with the English term kept visible). */
  term: string;
  /** One short UK courtroom context / usage note in the language. */
  note: string;
}

export interface LocaleContent {
  lang: Locale;
  /** Language name in itself, e.g. "Polski". */
  nativeName: string;
  dir: "ltr" | "rtl";
  /** Open Graph locale, e.g. "pl_PL". */
  ogLocale: string;
  ui: {
    /** "Skip to content" */
    skipToContent: string;
    /** Header nav labels */
    navGuide: string;
    navGlossary: string;
    /** Label for the language switcher, e.g. "Language" */
    languageLabel: string;
    /** "Guides in your language" heading shown on glossary/guide pages and footer */
    otherPageLabel: string;
    /** Footer line: independent study aid, not affiliated with CIOL */
    footerDisclaimer: string;
    /** Footer link text for the English site, e.g. "English site" */
    englishSite: string;
    /** Note under the table: the English term is the one used in the exam/court */
    glossaryTableNote: string;
    colEnglish: string;
    colTerm: string;
    colNote: string;
    /** Download button text */
    ctaButton: string;
    /** Last-updated label, e.g. "Updated" */
    updated: string;
  };
  guide: {
    /** <title>, about 55-65 characters */
    title: string;
    /** meta description, about 140-160 characters */
    description: string;
    h1: string;
    /** 1-2 sentence standfirst under the h1 */
    standfirst: string;
    sections: GuideSection[];
    ctaTitle: string;
    ctaBody: string;
    /** Link text pointing to the glossary page */
    glossaryLink: string;
  };
  glossary: {
    title: string;
    description: string;
    h1: string;
    standfirst: string;
    /** Short how-to-use paragraph(s) above the table. */
    howToUse: string[];
    entries: GlossaryEntry[];
    ctaTitle: string;
    ctaBody: string;
    /** Link text pointing to the guide page */
    guideLink: string;
  };
}
