import { APP_STORE_LINK } from "@/lib/i18n";

export function AppCta({ title, body, button }: { title: string; body: string; button: string }) {
  return (
    <aside className="mt-16 rounded-2xl border border-teal-200 bg-teal-50/60 p-6 sm:p-8">
      <h2 className="text-lg font-semibold text-stone-900">{title}</h2>
      <p className="mt-2 text-stone-700 leading-relaxed">{body}</p>
      <a
        href={APP_STORE_LINK}
        className="mt-5 inline-flex min-h-11 items-center rounded-full bg-stone-900 px-5 py-2 text-sm font-medium text-white hover:bg-stone-700 transition-colors"
      >
        {button}
      </a>
    </aside>
  );
}
