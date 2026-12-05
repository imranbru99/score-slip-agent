import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatWhen } from "@/lib/dates";
import { prisma } from "@/lib/db";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Essay" };
  return { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, type: "article" } };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  const paragraphs = post.content.split(/\n\n+/).filter(Boolean);
  return (
    <article className="wrap narrow section prose">
      <p className="kicker">{post.authorName}{post.publishedAt ? ` · ${formatWhen(post.publishedAt)}` : ""}</p>
      <h1>{post.title}</h1>
      <p className="lede">{post.excerpt}</p>
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
    </article>
  );
}
