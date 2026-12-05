import { DeskNav } from "@/components/nav";
import { loadBrand } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const brand = await loadBrand();
  return (
    <div className="desk-shell">
      <DeskNav user={user} brand={brand} />
      <div className="desk-main">
        <a className="skip-link" href="#main">Skip to content</a>
        <main id="main">{children}</main>
      </div>
    </div>
  );
}
