import type { Metadata, Viewport } from "next";
import { Inter, Noto_Naskh_Arabic, Vazirmatn } from "next/font/google";
import { notFound } from "next/navigation";
import "../../globals.css";
import { SiteFooter, SiteHeader, SkipLink } from "@/components/SiteChrome";
import { LOCALES, getLocaleContent, isLocale, pagePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const naskh = Noto_Naskh_Arabic({ variable: "--font-naskh", subsets: ["arabic"], display: "swap" });
const vazir = Vazirmatn({ variable: "--font-vazir", subsets: ["arabic"], display: "swap" });

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export default async function IntlLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = getLocaleContent(lang);

  return (
    <html
      lang={lang === "zh" ? "zh-Hans" : lang}
      dir={c.dir}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${naskh.variable} ${vazir.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900">
        <SkipLink label={c.ui.skipToContent} />
        <SiteHeader
          nav={[
            { href: pagePath(lang, "dpsi-law-guide"), label: c.ui.navGuide },
            { href: pagePath(lang, "uk-legal-glossary"), label: c.ui.navGlossary },
          ]}
        />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter disclaimer={c.ui.footerDisclaimer} links={[{ href: "/", label: c.ui.englishSite }]} />
      </body>
    </html>
  );
}
