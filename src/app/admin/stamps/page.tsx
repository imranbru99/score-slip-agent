import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveStamp } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function AdminStampsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const stamps = await prisma.stamp.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <p className="kicker">Stamps</p>
      <h1>Stamp book</h1>
      <p>Labels and phrases only. This page does not upload a file.</p>
      <Flash saved={query.saved} error={query.error} />
      {stamps.map((stamp) => (
        <form key={stamp.id} action={saveStamp} className="fields panel" style={{ marginBottom: "0.8rem" }}>
          <input type="hidden" name="id" value={stamp.id} />
          <label>Label<input name="label" defaultValue={stamp.label} /></label>
          <label>Phrase<input name="phrase" defaultValue={stamp.phrase} /></label>
          <label>Sort<input name="sortOrder" defaultValue={String(stamp.sortOrder)} /></label>
          <label className="check"><input type="checkbox" name="active" defaultChecked={stamp.active} /> Active</label>
          <button className="btn btn-line" type="submit">Save stamp</button>
        </form>
      ))}
      <form action={saveStamp} className="fields panel">
        <h2>New stamp</h2>
        <label>Label<input name="label" /></label>
        <label>Phrase<input name="phrase" /></label>
        <label>Sort<input name="sortOrder" defaultValue="4" /></label>
        <label className="check"><input type="checkbox" name="active" defaultChecked /> Active</label>
        <button className="btn btn-stamp" type="submit">Add stamp</button>
      </form>
    </div>
  );
}
