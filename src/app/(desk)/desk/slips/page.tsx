import Link from "next/link";
import { Flash } from "@/components/bits";
import { SlipTable, toSlipRow } from "@/components/slip-table";
import { can } from "@/lib/permissions";
import { listSlips, slipScope } from "@/lib/slips";
import { requireUser } from "@/server/session";

export default async function SlipsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string; learner?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const learner = String(query.learner || "").trim().slice(0, 80);
  const where = user.role === "USER" ? slipScope(user) : learner ? { learnerName: learner } : {};
  const slips = await listSlips(where);
  return (
    <div>
      <div className="cluster" style={{ justifyContent: "space-between" }}>
        <div>
          <p className="kicker">Slips</p>
          <h1>Score slips</h1>
        </div>
        {can(user, "slips.write.all") ? <Link className="btn btn-stamp" href="/desk/slips/new">Enter a score</Link> : null}
      </div>
      <Flash saved={query.saved} error={query.error} />
      <SlipTable slips={slips.map(toSlipRow)} base="/desk/slips" />
    </div>
  );
}
