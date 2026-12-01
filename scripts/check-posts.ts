/**
 * Quality gate for blog posts. Run: node scripts/check-posts.ts [file.md ...]
 * With no arguments it checks every post in content/blog. Exits 1 on any failure.
 * The daily blog agent must pass this before opening a pull request.
 */
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "content", "blog");

// Words and patterns that read as AI filler (Wikipedia "Signs of AI writing") or puffery.
const BANNED = [
  "delve", "tapestry", "testament to", "navigate the", "navigating the", "in today's", "ever-evolving",
  "game-changer", "game changer", "unlock", "elevate", "seamless", "embark", "journey", "realm", "landscape",
  "crucial", "pivotal", "vital role", "it's important to note", "it is important to note", "in conclusion",
  "whether you're", "look no further", "boost your", "supercharge", "harness", "robust", "comprehensive guide",
];

type Result = { file: string; problems: string[] };

function check(file: string, slugs: Map<string, string>): Result {
  const problems: string[] = [];
  const slug = path.basename(file, ".md");
  const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) problems.push("file name must be a lowercase-hyphenated slug");
  if (!m) return { file, problems: [...problems, "missing front matter"] };
  const fm: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const kv = /^(\w+):\s*(.*)$/.exec(line);
    if (kv) fm[kv[1]] = kv[2].replace(/^["']|["']$/g, "").trim();
  }
  const body = m[2];
  const lower = body.toLowerCase();

  if (!fm.title) problems.push("front matter: title missing");
  else if (fm.title.length > 70) problems.push(`title is ${fm.title.length} chars (max 70)`);
  if (!fm.description) problems.push("front matter: description missing");
  else if (fm.description.length < 70 || fm.description.length > 160)
    problems.push(`description is ${fm.description.length} chars (70-160)`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fm.date ?? "")) problems.push("front matter: date must be YYYY-MM-DD");

  const titleKey = (fm.title ?? "").toLowerCase();
  if (slugs.has(titleKey) && slugs.get(titleKey) !== slug) problems.push(`same title as ${slugs.get(titleKey)}`);
  slugs.set(titleKey, slug);

  const words = body.split(/\s+/).filter(Boolean).length;
  if (words < 700) problems.push(`only ${words} words (min 700)`);
  if (words > 2500) problems.push(`${words} words (max 2500)`);
  if (/^#\s/m.test(body)) problems.push("use ## and ### only; the page already has the title as h1");
  if ((body.match(/^##\s/gm) ?? []).length < 3) problems.push("needs at least 3 ## sections");
  if (/[—–]/.test(body + (fm.title ?? "") + (fm.description ?? ""))) problems.push("contains an em or en dash");
  for (const w of BANNED) if (lower.includes(w)) problems.push(`filler word or phrase: "${w}"`);
  if (/<[a-z][\s\S]*?>/i.test(body)) problems.push("raw HTML is not allowed");

  const sources = /^##\s+Sources\s*$/m.exec(body);
  if (!sources) problems.push('needs a final "## Sources" section');
  else {
    const links = body.slice(sources.index).match(/\]\(https?:\/\/[^)]+\)/g) ?? [];
    if (links.length < 2) problems.push("Sources needs at least 2 linked sources");
  }
  if (!/\]\(\/blog\/[a-z0-9-]+\)/.test(body) && fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).length > 1)
    problems.push("link to at least one other post on the blog");
  return { file, problems };
}

const args = process.argv.slice(2);
const files = args.length ? args : fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).map((f) => path.join(DIR, f));
const slugs = new Map<string, string>();
const results = files.map((f) => check(f, slugs));
let failed = 0;
for (const r of results) {
  if (r.problems.length) {
    failed++;
    console.log(`✗ ${path.relative(process.cwd(), r.file)}`);
    for (const p of r.problems) console.log(`   - ${p}`);
  } else console.log(`✓ ${path.relative(process.cwd(), r.file)}`);
}
if (!files.length) console.log("no posts");
process.exit(failed ? 1 : 0);
