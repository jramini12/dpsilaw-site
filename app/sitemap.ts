import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { HUB_PATH, LOCALES, PAGE_KINDS, languageAlternates, pagePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts[0]?.updated ?? posts[0]?.date;
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: latest, changeFrequency: "daily", priority: 0.8 },
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.updated ?? p.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}${HUB_PATH}`, changeFrequency: "monthly", priority: 0.5 },
    ...LOCALES.flatMap((lang) =>
      PAGE_KINDS.map((kind) => ({
        url: `${SITE_URL}${pagePath(lang, kind)}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(languageAlternates(kind)).map(([k, v]) => [k, `${SITE_URL}${v}`]),
          ),
        },
      })),
    ),
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/support`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
