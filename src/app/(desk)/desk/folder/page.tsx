import Link from "next/link";
import { Stamp } from "@/components/bits";
import { formatDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { listSlips, slipScope } from "@/lib/slips";
import { requireUser } from "@/server/session";

export default async function FolderPage() {
  const user = await requireUser();
  if (user.role === "USER") {
    const slips = await listSlips(slipScope(user));
    return (
      <div>
        <p className="kicker">Folder</p>
        <h1>{user.learnerName || "No learner name yet"}</h1>
        <p>This parent account stores one learner name as text. Slips match that text. There is no child login.</p>
        {!user.learnerName ? <p className="note-wait">Add the learner name on your profile before slips can match.</p> : null}
        <div className="grid-2">
          {slips.map((slip) => (
            <article key={slip.id} className="folder">
              <p className="kicker">{formatDay(slip.dayKey)}</p>
              <h2><Link href={`/desk/slips/${slip.id}`}>{slip.subject}</Link></h2>
              <p>{slip.correctCount} correct of {slip.totalCount}</p>
              {slip.filed ? <Stamp>{slip.filedLine}</Stamp> : <p>Waiting for SCORE_PCT.</p>}
            </article>
          ))}
        </div>
      </div>
    );
  }

  const groups = await prisma.scoreSlip.groupBy({
    by: ["learnerName"],
    _count: { _all: true },
    orderBy: { learnerName: "asc" },
  });
  return (
    <div>
      <p className="kicker">Cabinet</p>
      <h1>Folders by learner name</h1>
      <p>Each name is text on the slips. A parent account sees only the name stored on that account.</p>
      <div className="grid-3">
        {groups.map((group) => (
          <article key={group.learnerName} className="folder">
            <h2>{group.learnerName}</h2>
            <p>{group._count._all} {group._count._all === 1 ? "slip" : "slips"}</p>
            <Link href={`/desk/slips?learner=${encodeURIComponent(group.learnerName)}`}>Open the list</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
