import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "DPSI Law blog",
  description:
    "Plain guides to the DPSI Law exam: how each unit works, legal terminology, practice methods and what examiners look for.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900">DPSI Law blog</h1>
      <p className="mt-4 text-lg text-stone-600 leading-relaxed">
        Guides for candidates preparing for the Diploma in Public Service Interpreting, Law option.
      </p>

      {posts.length === 0 ? (
        <p className="mt-12 text-stone-500">The first guides are on their way.</p>
      ) : (
        <ul className="mt-12 divide-y divide-stone-200 border-y border-stone-200">
          {posts.map((post) => (
            <li key={post.slug} className="py-6">
              <Link href={`/blog/${post.slug}`} className="group block rounded-md">
                <h2 className="text-xl font-semibold text-stone-900 group-hover:text-teal-700 transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-stone-600 leading-relaxed">{post.description}</p>
                <p className="mt-3 text-sm text-stone-500">
                  <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
