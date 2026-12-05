import { AdminNav } from "@/components/nav";
import { loadBrand } from "@/lib/settings";
import { requireStaff } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireStaff();
  const brand = await loadBrand();
  return (
    <div className="desk-shell">
      <AdminNav user={user} brand={brand} />
      <div className="desk-main">
        <a className="skip-link" href="#main">Skip to content</a>
        <main id="main">{children}</main>
      </div>
    </div>
  );
}
