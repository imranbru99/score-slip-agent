import { notFound } from "next/navigation";
import { SlipForm } from "@/components/slip-form";
import { learnerNames, getSlip } from "@/lib/slips";
import { requirePermission } from "@/server/session";

export default async function EditSlipPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("slips.write.all");
  const { id } = await params;
  const slip = await getSlip(id);
  if (!slip) notFound();
  const names = await learnerNames();
  return (
    <div className="narrow">
      <p className="kicker">Edit</p>
      <h1>{slip.subject}</h1>
      <p>Saving clears the old line and asks SCORE_PCT to file the new counts.</p>
      <SlipForm
        id={slip.id}
        subject={slip.subject}
        learnerName={slip.learnerName}
        correctCount={String(slip.correctCount)}
        totalCount={String(slip.totalCount)}
        dayKey={slip.dayKey}
        period={slip.period}
        note={slip.note}
        returnTo="desk"
        learnerNames={names}
      />
    </div>
  );
}
