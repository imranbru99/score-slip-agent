import Link from "next/link";
import { formatWhen } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function FilingsPage() {
  await requirePermission("slips.read.all");
  const slips = await prisma.scoreSlip.findMany({ orderBy: [{ filed: "desc" }, { dayKey: "desc" }] });
  return (
    <div>
      <p className="kicker">Filings</p>
      <h1>Lines SCORE_PCT has written</h1>
      <p>Each filed line uses the form correct of total, percent percent.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Learner</th>
              <th>Line</th>
              <th>Filed at</th>
            </tr>
          </thead>
          <tbody>
            {slips.map((slip) => (
              <tr key={slip.id}>
                <td><Link href={`/admin/slips/${slip.id}`}>{slip.subject}</Link></td>
                <td>{slip.learnerName}</td>
                <td>{slip.filed ? slip.filedLine : "Not filed"}</td>
                <td>{slip.filedAt ? formatWhen(slip.filedAt) : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
