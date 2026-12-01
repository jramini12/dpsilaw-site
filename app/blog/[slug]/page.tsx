import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { APP_STORE_URL, SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      url: `/blog/${post.slug}`,
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-sm text-stone-500">
        <Link href="/blog" className="rounded-sm hover:text-stone-900 transition-colors">
          Blog
        </Link>
      </p>
      <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900 text-balance">{post.title}</h1>
      <p className="mt-4 text-sm text-stone-500">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.updated && (
          <>
            {" "}· Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
          </>
        )}{" "}
        · {post.readingMinutes} min read
      </p>

      <div className="post-body mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

      <aside className="mt-16 rounded-2xl border border-teal-200 bg-teal-50/60 p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-stone-900">Practise this on your iPhone</h2>
        <p className="mt-2 text-stone-600 leading-relaxed">
          DPSI Law: Interpreter Prep has legal flashcards with spaced repetition and courtroom and police-station
          dialogues you can play, pause and interpret out loud.
        </p>
        <a
          href={APP_STORE_URL}
          className="mt-5 inline-flex h-11 items-center rounded-full bg-stone-900 px-5 text-sm font-medium text-white hover:bg-stone-700 transition-colors"
        >
          Download on the App Store
        </a>
      </aside>
    </article>
  );
}
