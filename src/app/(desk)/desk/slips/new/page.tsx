import { SlipForm } from "@/components/slip-form";
import { todayKey } from "@/lib/dates";
import { learnerNames } from "@/lib/slips";
import { requirePermission } from "@/server/session";

export default async function NewSlipPage() {
  await requirePermission("slips.write.all");
  const names = await learnerNames();
  return (
    <div className="narrow">
      <p className="kicker">Enter a score</p>
      <h1>New slip</h1>
      <p>Type the subject, the correct count, and the total. The learner name is text. SCORE_PCT files the line when scoreEnabled is on.</p>
      <SlipForm dayKey={todayKey()} returnTo="desk" learnerNames={names} />
    </div>
  );
}
