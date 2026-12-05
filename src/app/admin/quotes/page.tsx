import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveQuote } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function QuotesPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const quotes = await prisma.quote.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <p className="kicker">Quotes</p>
      <h1>Lines from the room</h1>
      <Flash saved={query.saved} error={query.error} />
      {quotes.map((quote) => (
        <form key={quote.id} action={saveQuote} className="fields panel" style={{ marginBottom: "0.8rem" }}>
          <input type="hidden" name="id" value={quote.id} />
          <label>Name<input name="name" defaultValue={quote.name} /></label>
          <label>Role<input name="role" defaultValue={quote.role} /></label>
          <label>Quote<textarea name="quote" defaultValue={quote.quote} /></label>
          <label>Sort<input name="sortOrder" defaultValue={String(quote.sortOrder)} /></label>
          <label className="check"><input type="checkbox" name="published" defaultChecked={quote.published} /> Published</label>
          <button className="btn btn-line" type="submit">Save quote</button>
        </form>
      ))}
      <form action={saveQuote} className="fields panel">
        <h2>New quote</h2>
        <label>Name<input name="name" /></label>
        <label>Role<input name="role" /></label>
        <label>Quote<textarea name="quote" /></label>
        <label>Sort<input name="sortOrder" defaultValue="10" /></label>
        <label className="check"><input type="checkbox" name="published" defaultChecked /> Published</label>
        <button className="btn btn-stamp" type="submit">Add quote</button>
      </form>
    </div>
  );
}
