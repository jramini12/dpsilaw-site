import Link from "next/link";

export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-stone-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
    >
      {label}
    </a>
  );
}

export type NavItem = { href: string; label: string };

export function SiteHeader({ homeHref = "/", nav }: { homeHref?: string; nav: NavItem[] }) {
  return (
    <header className="border-b border-stone-200/70 bg-white/80 backdrop-blur sticky top-0 z-10">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between gap-4">
        <Link href={homeHref} className="flex items-center gap-2 rounded-md font-semibold tracking-tight">
          <span
            aria-hidden
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-teal-600 text-white text-xs font-bold"
          >
            DL
          </span>
          <span dir="ltr">DPSI Law</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-stone-600">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-sm hover:text-stone-900 transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({
  disclaimer,
  links,
  children,
}: {
  disclaimer: string;
  links: NavItem[];
  children?: React.ReactNode;
}) {
  return (
    <footer className="border-t border-stone-200/70 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-stone-500">
        <p>{disclaimer}</p>
        <div className="flex gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-sm hover:text-stone-900 transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
      {children}
    </footer>
  );
}
