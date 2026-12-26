import { Fragment } from "react";

// A bracketed group that is purely Latin, or a run of Latin words. Arabic-script text never matches.
const LATIN_RUN =
  /\((?:[A-Za-z0-9 ,.'’\/&:;+\-]+)\)|[A-Za-z][A-Za-z0-9'’\-\/&]*(?:\.[A-Za-z0-9]+)*(?: [A-Za-z0-9][A-Za-z0-9'’\-\/&]*(?:\.[A-Za-z0-9]+)*)*/g;

/** In RTL text, isolates every Latin run (with its brackets) so wrapping and bracket mirroring stay correct. */
export function Bidi({ text, rtl }: { text: string; rtl: boolean }) {
  if (!rtl) return <>{text}</>;
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LATIN_RUN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(
      <bdi key={i} dir="ltr" className={m[0].length <= 24 ? "whitespace-nowrap" : undefined}>
        {m[0]}
      </bdi>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return (
    <>
      {out.map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
    </>
  );
}

/** Renders text with [[bold]] markers; Latin runs are isolated when rtl. */
export function Rich({ text, rtl = false }: { text: string; rtl?: boolean }) {
  const parts = text.split(/\[\[(.+?)\]\]/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <strong key={i}>
            <Bidi text={p} rtl={rtl} />
          </strong>
        ) : (
          <Bidi key={i} text={p} rtl={rtl} />
        ),
      )}
    </>
  );
}
