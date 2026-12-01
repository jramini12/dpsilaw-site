/**
 * Quality gate for blog posts. Run: node scripts/check-posts.mts [file.md ...]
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
  "tapestry", "testament", "underscore", "showcase", "vibrant", "intricate", "meticulous", "garner", "foster",
  "enhance", "leverage", "multifaceted", "empower", "comprehensive", "invaluable", "plethora", "myriad", "paramount",
  "holistic", "nuanced", "a key role", "it's worth noting", "in summary", "stands as", "serves as", "marks a shift",
  "studies show", "experts agree", "in this article", "in this post", "let's dive", "dive into",
];

// Patterns that give AI text away even without banned words (see content/STYLE.md).
const PATTERNS: [RegExp, string][] = [
  [/(^|[.!?]\s+)(Additionally|Furthermore|Moreover|Ultimately|Overall|Notably),/m, "sentence opens with a connector (Additionally/Furthermore/...)"],
  [/\bnot (just|only|merely) [^.]{1,60}?,? but\b/i, '"not just X but Y" construction'],
  [/, (ensuring|helping|making|allowing|enabling|giving|leaving) (you|it|them|candidates)\b/i, '", ensuring/helping you..." tail'],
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
  const sources = /^##\s+Sources\s*$/m.exec(body);
  if (/<[a-z][\s\S]*?>/i.test(body)) problems.push("raw HTML is not allowed");
  for (const [re, label] of PATTERNS) if (re.test(body)) problems.push(label);

  const prose = body.slice(0, sources?.index ?? body.length);
  const lines = prose.split("\n").filter((l) => l.trim());
  const listLines = lines.filter((l) => /^\s*([-*]|\d+\.)\s/.test(l)).length;
  if (lines.length && listLines / lines.length > 0.35) problems.push(`too list-heavy: ${listLines} of ${lines.length} lines are bullets (write paragraphs)`);
  const bold = (prose.match(/\*\*[^*]+\*\*/g) ?? []).length;
  if (bold > 6) problems.push(`${bold} bold phrases (max 6)`);
  const headings = prose.match(/^##\s+(.*)$/gm) ?? [];
  if (headings.filter((h) => /\?\s*$/.test(h)).length > headings.length / 2) problems.push("most ## headings are questions");
  if (headings.some((h) => /^##\s+(Overview|Introduction|Tips|Conclusion|Summary|Final thoughts)\s*$/i.test(h)))
    problems.push("generic heading (Overview/Introduction/Conclusion...); say what the section gives the reader");
  const sentences = prose.replace(/^[#>|\-*\d.].*$/gm, "").split(/(?<=[.!?])\s+/).map((x) => x.split(/\s+/).filter(Boolean).length).filter((n) => n > 2);
  if (sentences.length > 15) {
    const mean = sentences.reduce((a, b) => a + b, 0) / sentences.length;
    const sd = Math.sqrt(sentences.reduce((a, b) => a + (b - mean) ** 2, 0) / sentences.length);
    if (sd < 5) problems.push(`sentence lengths too even (spread ${sd.toFixed(1)} words); mix short and long sentences`);
  }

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
