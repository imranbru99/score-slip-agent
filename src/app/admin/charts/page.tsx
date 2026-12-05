import { prisma } from "@/lib/db";
import { loadBrand } from "@/lib/settings";
import { requirePermission } from "@/server/session";

export default async function ChartsPage() {
  await requirePermission("slips.read.all");
  const brand = await loadBrand();
  const slips = await prisma.scoreSlip.findMany({ where: { filed: true } });
  const buckets = new Map<string, { sum: number; count: number }>();
  for (const slip of slips) {
    const row = buckets.get(slip.subject) || { sum: 0, count: 0 };
    row.sum += slip.percent;
    row.count += 1;
    buckets.set(slip.subject, row);
  }
  const rows = Array.from(buckets.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  return (
    <div>
      <p className="kicker">Charts</p>
      <h1>Percent by subject</h1>
      <p>{brand.scoreEnabled ? "scoreEnabled is on." : "scoreEnabled is off."} Bars use filed slips only.</p>
      {rows.length === 0 ? <p className="note-wait">No filed slips yet.</p> : null}
      {rows.map(([subject, row]) => {
        const average = Math.round(row.sum / row.count);
        return (
          <div key={subject} className="bar-row">
            <div className="bar-label"><span>{subject}</span><span>{average} percent · {row.count}</span></div>
            <div className="bar" role="img" aria-label={`${subject} averages ${average} percent`}>
              <span style={{ width: `${average}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
