import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";
import { appUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = appUrl();
  const paths = [
    "",
    "/about",
    "/how-it-works",
    "/features",
    "/the-slip",
    "/the-line",
    "/the-folder",
    "/pricing",
    "/faq",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
    "/accessibility",
    "/disclaimer",
    "/stamps",
    "/login",
    "/register",
  ];
  let posts: Array<{ slug: string; updatedAt: Date }> = [];
  try {
    posts = await prisma.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } });
  } catch {
    posts = [];
  }
  return [
    ...paths.map((path) => ({ url: `${base}${path || "/"}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.7 })),
    ...posts.map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: post.updatedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
