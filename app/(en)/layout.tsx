import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { SkipLink, SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { HUB_PATH, allLocaleContent, pagePath } from "@/lib/i18n";
import "../globals.css";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: {
    default: "DPSI Law: Interpreter Prep",
    template: "%s | DPSI Law: Interpreter Prep",
  },
  description:
    "Flashcards and karaoke-style courtroom practice scenarios for UK DPSI Law candidates. Build legal vocabulary and rehearse live interpreting drills.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "DPSI Law: Interpreter Prep",
    description:
      "Flashcards and karaoke-style courtroom practice scenarios for UK DPSI Law candidates.",
    url: SITE_URL,
    siteName: "DPSI Law: Interpreter Prep",
    type: "website",
    locale: "en_GB",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900">
        <SkipLink label="Skip to content" />
        <SiteHeader
          nav={[
            { href: "/", label: "Home" },
            { href: "/blog", label: "Blog" },
            { href: "/about", label: "About" },
            { href: "/support", label: "Support" },
          ]}
        />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter
          disclaimer="&copy; 2026 DPSI Law: Interpreter Prep. Independent study aid. Not affiliated with or endorsed by the Chartered Institute of Linguists."
          links={[
            { href: "/privacy", label: "Privacy" },
            { href: "/support", label: "Support" },
          ]}
        >
          <nav aria-label="Guides in your language" className="mx-auto max-w-6xl px-6 pb-8 text-xs text-stone-500">
            <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link href={HUB_PATH} className="rounded-sm hover:text-stone-900 transition-colors">
                Guides in your language
              </Link>
              {allLocaleContent().map((c) => (
                <Link
                  key={c.lang}
                  href={pagePath(c.lang, "dpsi-law-guide")}
                  lang={c.lang}
                  hrefLang={c.lang}
                  className="rounded-sm hover:text-stone-900 transition-colors"
                >
                  {c.nativeName}
                </Link>
              ))}
            </p>
          </nav>
        </SiteFooter>
      </body>
    </html>
  );
}
