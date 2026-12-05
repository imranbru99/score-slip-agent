import { Flash } from "@/components/bits";
import { formatWhen } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { markNoticeRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export default async function NoticesPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const notices = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 40,
  });
  return (
    <div>
      <p className="kicker">Notices</p>
      <h1>Filed-line notices</h1>
      <Flash saved={query.saved} />
      {notices.some((notice) => !notice.read) ? (
        <form action={markNoticeRead}>
          <input type="hidden" name="id" value="all" />
          <button className="btn btn-line" type="submit">Mark all read</button>
        </form>
      ) : null}
      <div className="section" style={{ paddingTop: "1rem" }}>
        {notices.length === 0 ? <p className="note-wait">No notices yet. SCORE_PCT writes one when a line changes.</p> : null}
        {notices.map((notice) => (
          <article key={notice.id} className="panel" style={{ marginBottom: "0.7rem" }}>
            <p className="kicker">{notice.read ? "Read" : "New"} · {formatWhen(notice.createdAt)}</p>
            <h2>{notice.title}</h2>
            <p>{notice.body}</p>
            {!notice.read ? (
              <form action={markNoticeRead}>
                <input type="hidden" name="id" value={notice.id} />
                <button className="btn btn-line" type="submit">Mark read</button>
              </form>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
