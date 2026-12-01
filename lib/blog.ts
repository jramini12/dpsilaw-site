import fs from "node:fs";
import path from "node:path";
import { renderMarkdown, type Heading } from "./markdown";

/**
 * Posts live in content/blog/<slug>.md with a small front matter block:
 *
 * ---
 * title: How the DPSI Law sight translation works
 * description: One or two sentences for Google and link previews (under 160 characters).
 * date: 2026-12-01
 * updated: 2026-12-05   (optional)
 * audio: /audio/<slug>.m4a   (optional: a talk by our interpreter; the post body is its transcript)
 * audioCaption: Our interpreter on ...   (optional)
 * ---
 */
export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  /** Optional audio talk in public/audio, e.g. "/audio/sight-translation.m4a". */
  audio?: string;
  audioCaption?: string;
};
export type Post = PostMeta & { html: string; headings: Heading[]; readingMinutes: number };

const DIR = path.join(process.cwd(), "content", "blog");

function parse(slug: string, raw: string): Post {
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw.replace(/\r\n/g, "\n"));
  if (!m) throw new Error(`content/blog/${slug}.md has no front matter`);
  const fields: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const kv = /^(\w+):\s*(.*)$/.exec(line);
    if (kv) fields[kv[1]] = kv[2].replace(/^["']|["']$/g, "").trim();
  }
  for (const key of ["title", "description", "date"]) {
    if (!fields[key]) throw new Error(`content/blog/${slug}.md is missing "${key}"`);
  }
  const { html, headings } = renderMarkdown(m[2]);
  const words = m[2].split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: fields.title,
    description: fields.description,
    date: fields.date,
    updated: fields.updated || undefined,
    audio: fields.audio || undefined,
    audioCaption: fields.audioCaption || undefined,
    html,
    headings,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f.replace(/\.md$/, ""), fs.readFileSync(path.join(DIR, f), "utf8")))
    .filter((p) => p.date <= new Date().toISOString().slice(0, 10)) // future-dated posts stay hidden
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
