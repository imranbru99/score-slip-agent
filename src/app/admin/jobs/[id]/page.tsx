import { notFound } from "next/navigation";
import { formatWhen } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <article>
      <p className="kicker">{job.type}</p>
      <h1>{job.status}</h1>
      <p>Created {formatWhen(job.createdAt)} by {job.createdBy?.name || "the seed or a script"}.</p>
      <p>Attempts: {job.attempts}</p>
      {job.result ? <p className="panel">{job.result}</p> : null}
      {job.lastError ? <p className="note-bad">{job.lastError}</p> : null}
      <p className="muted">Payload: {job.payload}</p>
    </article>
  );
}
