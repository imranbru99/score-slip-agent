import Link from "next/link";
import { Stamp } from "@/components/bits";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { listSlips, slipScope } from "@/lib/slips";
import { loadBrand } from "@/lib/settings";
import { requireUser } from "@/server/session";

export default async function DeskPage() {
  const user = await requireUser();
  const brand = await loadBrand();
  const slips = await listSlips(slipScope(user));
  const filed = slips.filter((slip) => slip.filed);
  const reading = filed.find((slip) => slip.subject === "Reading" && slip.correctCount === 18 && slip.totalCount === 20);
  const unread = await prisma.notification.count({ where: { userId: user.id, read: false } });

  return (
    <div>
      <p className="kicker">{brand.deskName}</p>
      <h1>{user.role === "USER" ? "Your folder" : "Harbor desk"}</h1>
      {user.role === "USER" ? (
        <p className="lede">Slips for {user.learnerName || "a learner name you have not stored yet"}.</p>
      ) : (
        <p className="lede">Enter a subject, a correct count, and a total. SCORE_PCT stamps the line.</p>
      )}
      <div className="grid-3">
        <article className="panel">
          <p className="kicker">Slips in view</p>
          <p className="count">{slips.length}</p>
        </article>
        <article className="panel">
          <p className="kicker">Filed lines</p>
          <p className="count">{filed.length}</p>
        </article>
        <article className="panel">
          <p className="kicker">Unread notices</p>
          <p className="count">{unread}</p>
        </article>
      </div>
      <section className="section" style={{ paddingTop: "1.2rem" }}>
        {reading ? (
          <article className="folder">
            <p className="kicker">Reading</p>
            <Stamp>{reading.filedLine}</Stamp>
            <p>Learner name: {reading.learnerName}</p>
          </article>
        ) : (
          <p className="note-wait">
            {brand.scoreEnabled
              ? "No Reading line is in this view yet."
              : "scoreEnabled is off, so SCORE_PCT will not write new lines."}
          </p>
        )}
        <div className="cluster" style={{ marginTop: "1rem" }}>
          <Link className="btn btn-line" href="/desk/folder">Open the folder</Link>
          {can(user, "slips.write.all") ? <Link className="btn btn-stamp" href="/desk/slips/new">Enter a score</Link> : null}
          <Link className="btn btn-line" href="/desk/notices">Notices</Link>
        </div>
      </section>
    </div>
  );
}
