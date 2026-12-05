import Link from "next/link";
import { Stamp } from "@/components/bits";
import { prisma } from "@/lib/db";
import { loadBrand } from "@/lib/settings";
import { runScorePct } from "@/server/admin-actions";
import { requireStaff } from "@/server/session";

export default async function AdminHome() {
  await requireStaff();
  const brand = await loadBrand();
  const [slips, users, pending, messages, reading] = await Promise.all([
    prisma.scoreSlip.count(),
    prisma.user.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.contactMessage.count({ where: { handled: false } }),
    prisma.scoreSlip.findFirst({ where: { subject: "Reading", correctCount: 18, totalCount: 20 } }),
  ]);
  return (
    <div>
      <p className="kicker">{brand.deskName}</p>
      <h1>Admin cabinet</h1>
      <p>{brand.scoreEnabled ? "scoreEnabled is on." : "scoreEnabled is off. SCORE_PCT will skip."}</p>
      <div className="grid-3">
        <article className="panel"><p className="kicker">Slips</p><p className="count">{slips}</p></article>
        <article className="panel"><p className="kicker">Accounts</p><p className="count">{users}</p></article>
        <article className="panel"><p className="kicker">Pending jobs</p><p className="count">{pending}</p></article>
      </div>
      <section className="section">
        {reading?.filed ? <Stamp>{reading.filedLine}</Stamp> : <p className="note-wait">The Reading line is not filed yet.</p>}
        <p className="muted">{messages} open contact {messages === 1 ? "note" : "notes"}.</p>
        <div className="cluster">
          <form action={runScorePct}>
            <button className="btn btn-stamp" type="submit">Run SCORE_PCT</button>
          </form>
          <Link className="btn btn-line" href="/admin/slips/new">Enter a score</Link>
          <Link className="btn btn-line" href="/admin/jobs">Job queue</Link>
        </div>
      </section>
    </div>
  );
}
