import Link from "next/link";
import { Flash } from "@/components/bits";
import { formatWhen } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { runScorePct } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function JobsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("jobs.read");
  const query = await searchParams;
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } });
  return (
    <div>
      <p className="kicker">Jobs</p>
      <h1>SCORE_PCT</h1>
      <p>The button enqueues SCORE_PCT and runs due jobs. The same work runs from npm run jobs.</p>
      <Flash saved={query.saved} />
      <form action={runScorePct}>
        <button className="btn btn-stamp" type="submit">Run SCORE_PCT</button>
      </form>
      <div className="table-wrap" style={{ marginTop: "1rem" }}>
        <table>
          <thead>
            <tr><th>When</th><th>Type</th><th>Status</th><th>By</th></tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td><Link href={`/admin/jobs/${job.id}`}>{formatWhen(job.createdAt)}</Link></td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.createdBy?.name || "system"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
