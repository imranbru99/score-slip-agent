import { SlipForm } from "@/components/slip-form";
import { todayKey } from "@/lib/dates";
import { learnerNames } from "@/lib/slips";
import { requirePermission } from "@/server/session";

export default async function AdminNewSlipPage() {
  await requirePermission("slips.write.all");
  const names = await learnerNames();
  return (
    <div className="narrow">
      <p className="kicker">Enter a score</p>
      <h1>New slip</h1>
      <SlipForm dayKey={todayKey()} returnTo="admin" learnerNames={names} />
    </div>
  );
}
