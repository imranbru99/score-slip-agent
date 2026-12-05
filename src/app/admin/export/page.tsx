import Link from "next/link";
import { requirePermission } from "@/server/session";

export default async function AdminExportPage() {
  await requirePermission("export.slips");
  return (
    <article>
      <p className="kicker">CSV</p>
      <h1>Export every slip</h1>
      <p>The file lists day, subject, learner name, counts, percent, and the filed line. Parent exports from the desk are limited to one learner name. This export is the full cabinet.</p>
      <Link className="btn btn-stamp" href="/api/slips/export">Download score-slips.csv</Link>
    </article>
  );
}
