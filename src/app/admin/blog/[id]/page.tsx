import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { deletePost } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <div className="narrow">
      <p className="kicker">Blog</p>
      <h1>{post.title}</h1>
      <Flash saved={query.saved} error={query.error} />
      <PostForm
        id={post.id}
        title={post.title}
        slug={post.slug}
        excerpt={post.excerpt}
        content={post.content}
        authorName={post.authorName}
        published={post.published}
      />
      <form action={deletePost} className="panel" style={{ marginTop: "1rem" }}>
        <input type="hidden" name="id" value={post.id} />
        <label className="check"><input type="checkbox" name="confirm" /> Confirm removal</label>
        <button className="btn btn-danger" type="submit">Delete essay</button>
      </form>
    </div>
  );
}
