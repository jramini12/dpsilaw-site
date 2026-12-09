import Link from "next/link";
import { allLocaleContent, pagePath, type Locale, type PageKind } from "@/lib/i18n";

export function LangSwitcher({ current, kind, label }: { current: Locale; kind: PageKind; label: string }) {
  return (
    <nav aria-label={label} className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm text-stone-500">
      <span className="me-2">{label}:</span>
      {allLocaleContent().map((c) => {
        const active = c.lang === current;
        return (
          <Link
            key={c.lang}
            href={pagePath(c.lang, kind)}
            lang={c.lang === "zh" ? "zh-Hans" : c.lang}
            hrefLang={c.lang === "zh" ? "zh-Hans" : c.lang}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded-full bg-stone-900 px-3 py-1 font-medium text-white"
                : "rounded-full px-3 py-1 hover:bg-stone-200/60 hover:text-stone-900 transition-colors"
            }
          >
            {c.nativeName}
          </Link>
        );
      })}
    </nav>
  );
}
