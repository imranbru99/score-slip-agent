import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("blog.write");
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div>
      <div className="cluster" style={{ justifyContent: "space-between" }}>
        <div>
          <p className="kicker">Blog</p>
          <h1>Essays</h1>
        </div>
        <Link className="btn btn-stamp" href="/admin/blog/new">New essay</Link>
      </div>
      <Flash saved={query.saved} />
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
            <span className="muted"> · {post.published ? "Published" : "Draft"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
