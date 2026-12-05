import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { loadBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [brand, user] = await Promise.all([loadBrand(), getSessionUser()]);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader brand={brand} user={user} />
      <main id="main">{children}</main>
      <SiteFooter brand={brand} signedIn={Boolean(user)} />
    </>
  );
}
