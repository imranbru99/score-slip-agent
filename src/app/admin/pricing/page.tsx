import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { savePlan } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function AdminPricingPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <p className="kicker">Pricing</p>
      <h1>Board rates</h1>
      <p>These texts appear on the public pricing page. Nothing here charges a card.</p>
      <Flash saved={query.saved} error={query.error} />
      {plans.map((plan) => (
        <form key={plan.id} action={savePlan} className="fields panel" style={{ marginBottom: "0.8rem" }}>
          <input type="hidden" name="id" value={plan.id} />
          <label>Name<input name="name" defaultValue={plan.name} /></label>
          <label>Price<input name="priceText" defaultValue={plan.priceText} /></label>
          <label>Period<input name="period" defaultValue={plan.period} /></label>
          <label>Description<textarea name="description" defaultValue={plan.description} /></label>
          <label>Features, one per line<textarea name="features" defaultValue={plan.features} /></label>
          <label>Sort<input name="sortOrder" defaultValue={String(plan.sortOrder)} /></label>
          <label className="check"><input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} /> Highlight</label>
          <label className="check"><input type="checkbox" name="active" defaultChecked={plan.active} /> Active</label>
          <button className="btn btn-line" type="submit">Save plan</button>
        </form>
      ))}
      <form action={savePlan} className="fields panel">
        <h2>New plan</h2>
        <label>Name<input name="name" /></label>
        <label>Price<input name="priceText" /></label>
        <label>Period<input name="period" defaultValue="per term" /></label>
        <label>Description<textarea name="description" /></label>
        <label>Features<textarea name="features" /></label>
        <label>Sort<input name="sortOrder" defaultValue="4" /></label>
        <label className="check"><input type="checkbox" name="active" defaultChecked /> Active</label>
        <button className="btn btn-stamp" type="submit">Add plan</button>
      </form>
    </div>
  );
}
