import Link from "next/link";
import { logout } from "@/server/auth-actions";
import { FOOTER_POLICY, FOOTER_PRODUCT, PRODUCT, PUBLIC_NAV } from "@/lib/copy";
import type { Brand, SessionUser } from "@/lib/types";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({ brand, user }: { brand: Brand; user: SessionUser | null }) {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <span className="mark" aria-hidden="true">S</span>
        {brand.companyName || PRODUCT}
      </Link>
      <nav className="nav" aria-label="Public">
        {PUBLIC_NAV.map((item) => (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ))}
        {user ? <Link href={user.role === "USER" ? "/desk" : "/admin"}>Desk</Link> : <Link href="/login">Sign in</Link>}
        <ThemeToggle />
      </nav>
    </header>
  );
}

export function SiteFooter({ brand, signedIn }: { brand: Brand; signedIn: boolean }) {
  return (
    <footer className="site-footer">
      <div>
        <p className="brand">{brand.companyName}</p>
        <p>{brand.deskName} keeps paper scores in {brand.roomName}. A parent account holds one learner name. There is no camera and no child login.</p>
        <p>
          <a href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a>
        </p>
      </div>
      <div>
        <p className="kicker">Folder</p>
        <ul>
          {FOOTER_PRODUCT.map((item) => (
            <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
          ))}
        </ul>
      </div>
      <div>
        <p className="kicker">Policies</p>
        <ul>
          {FOOTER_POLICY.map((item) => (
            <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
          ))}
          {signedIn ? (
            <li>
              <form action={logout}>
                <button className="btn btn-ghost" type="submit" style={{ paddingLeft: 0 }}>Sign out</button>
              </form>
            </li>
          ) : (
            <li><Link href="/login">Sign in</Link></li>
          )}
        </ul>
      </div>
    </footer>
  );
}
