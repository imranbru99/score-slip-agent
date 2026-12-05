import { PostForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export default async function NewPostPage() {
  const actor = await requirePermission("blog.write");
  return (
    <div className="narrow">
      <p className="kicker">Blog</p>
      <h1>New essay</h1>
      <PostForm authorName={actor.name} />
    </div>
  );
}
