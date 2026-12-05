import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash, Stamp } from "@/components/bits";
import { formatDay } from "@/lib/dates";
import { can } from "@/lib/permissions";
import { getSlip } from "@/lib/slips";
import { deleteSlip } from "@/server/slip-actions";
import { requireUser } from "@/server/session";

export default async function SlipDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const slip = await getSlip(id);
  if (!slip) notFound();
  if (user.role === "USER" && slip.learnerName !== user.learnerName) notFound();
  const writer = can(user, "slips.write.all");

  return (
    <article>
      <p className="kicker">{formatDay(slip.dayKey)} · {slip.period}</p>
      <h1>{slip.subject}</h1>
      <Flash saved={query.saved} error={query.error} />
      <p>Learner name: {slip.learnerName}</p>
      <p>{slip.correctCount} correct of {slip.totalCount}</p>
      {slip.filed ? <Stamp>{slip.filedLine}</Stamp> : <p className="note-wait">Waiting for SCORE_PCT.</p>}
      {slip.note ? <p>{slip.note}</p> : null}
      <p className="muted">Entered by {slip.enteredBy?.name || "a former account"}.</p>
      {writer ? (
        <div className="cluster">
          <Link className="btn btn-line" href={`/desk/slips/${slip.id}/edit`}>Edit</Link>
          <form action={deleteSlip} className="cluster">
            <input type="hidden" name="id" value={slip.id} />
            <input type="hidden" name="returnTo" value="desk" />
            <label className="check"><input type="checkbox" name="confirm" /> Confirm removal</label>
            <button className="btn btn-danger" type="submit">Remove slip</button>
          </form>
        </div>
      ) : null}
    </article>
  );
}
