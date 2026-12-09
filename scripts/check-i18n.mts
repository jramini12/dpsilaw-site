// Sanity check for content/i18n: every locale covers every core term, no empty fields, no dashes.
import { CORE_TERMS } from "../content/i18n/core-terms.ts";
import { LOCALES, type LocaleContent } from "../content/i18n/types.ts";

let errors = 0;
const fail = (m: string) => {
  errors++;
  console.error("FAIL " + m);
};

function walk(lang: string, path: string, v: unknown) {
  if (typeof v === "string") {
    if (!v.trim()) fail(`${lang} ${path} is empty`);
    if (/[–—]/.test(v)) fail(`${lang} ${path} has an en/em dash`);
    if (/<[a-z/][^>]*>/i.test(v)) fail(`${lang} ${path} contains HTML`);
  } else if (Array.isArray(v)) {
    if (v.length === 0 && !path.endsWith(".paragraphs")) fail(`${lang} ${path} is an empty list`);
    v.forEach((x, i) => walk(lang, `${path}[${i}]`, x));
  } else if (v && typeof v === "object") {
    for (const [k, x] of Object.entries(v)) walk(lang, `${path}.${k}`, x);
  }
}

const SECTIONS = ["scene", "what-it-is", "five-units", "courts", "police-station", "where-marks-go", "daily-routine", "dates-and-fees"];

for (const lang of LOCALES) {
  const c: LocaleContent = (await import(`../content/i18n/${lang}.ts`)).default;
  walk(lang, "", c);
  if (c.lang !== lang) fail(`${lang} lang field is ${c.lang}`);
  if (c.dir !== (["ar", "fa", "ur"].includes(lang) ? "rtl" : "ltr")) fail(`${lang} wrong dir`);
  const ids = c.glossary.entries.map((e) => e.id);
  if (ids.length < 45) fail(`${lang} only ${ids.length} entries`);
  if (new Set(ids).size !== ids.length) fail(`${lang} duplicate ids`);
  for (const t of CORE_TERMS) if (!ids.includes(t.id)) fail(`${lang} missing core term ${t.id}`);
  for (const id of ids) if (!CORE_TERMS.some((t) => t.id === id)) fail(`${lang} unknown id ${id}`);
  const secIds = c.guide.sections.map((s) => s.id).join(",");
  if (secIds !== SECTIONS.join(",")) fail(`${lang} guide sections: ${secIds}`);
  console.log(`${lang}: ${ids.length} glossary entries, ${c.guide.sections.length} guide sections`);
}
if (errors) {
  console.error(`${errors} problem(s)`);
  process.exit(1);
}
console.log("i18n content OK");
