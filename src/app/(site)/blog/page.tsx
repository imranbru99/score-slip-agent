import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/bits";
import { formatWhen } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Blog",
  "Essays from Harbor Room on filed lines, learner names, and what a percent stamp does not decide.",
);

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <article className="wrap">
      <PageHero
        kicker="Blog"
        title="Notes from the filing desk"
        lede="These essays explain the slip in plain language. They are written for this desk, not pasted in as filler."
      />
      <div className="grid-2 section" style={{ paddingTop: 0 }}>
        {posts.map((post) => (
          <article key={post.id} className="panel">
            <p className="kicker">{post.authorName}{post.publishedAt ? ` · ${formatWhen(post.publishedAt)}` : ""}</p>
            <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
        {posts.length === 0 ? <p>The journal is empty.</p> : null}
      </div>
    </article>
  );
}
