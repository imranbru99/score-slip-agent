import Link from "next/link";
import { Flash } from "@/components/bits";
import { SlipTable, toSlipRow } from "@/components/slip-table";
import { listSlips } from "@/lib/slips";
import { requirePermission } from "@/server/session";

export default async function AdminSlipsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("slips.read.all");
  const query = await searchParams;
  const slips = await listSlips();
  return (
    <div>
      <div className="cluster" style={{ justifyContent: "space-between" }}>
        <div>
          <p className="kicker">Cabinet</p>
          <h1>All slips</h1>
        </div>
        <Link className="btn btn-stamp" href="/admin/slips/new">Enter a score</Link>
      </div>
      <Flash saved={query.saved} />
      <SlipTable slips={slips.map(toSlipRow)} base="/admin/slips" />
    </div>
  );
}
