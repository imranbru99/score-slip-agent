import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { formatWhen } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { markMessage } from "@/server/contact-actions";
import { requirePermission } from "@/server/session";

export default async function MessagePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("messages.read");
  const { id } = await params;
  const query = await searchParams;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <article className="narrow">
      <p className="kicker">{formatWhen(message.createdAt)}</p>
      <h1>{message.subject}</h1>
      <Flash saved={query.saved} />
      <p>{message.name} · {message.email}</p>
      <p className="panel">{message.message}</p>
      <form action={markMessage}>
        <input type="hidden" name="id" value={message.id} />
        <label className="check">
          <input type="checkbox" name="handled" defaultChecked={message.handled} />
          Handled
        </label>
        <button className="btn btn-stamp" type="submit">Save</button>
      </form>
    </article>
  );
}
