import Link from "next/link";
import { headers } from "next/headers";
import { logout } from "@/server/auth-actions";
import { can } from "@/lib/permissions";
import type { Brand, SessionUser } from "@/lib/types";
import { ThemeToggle } from "./theme-toggle";

function active(path: string, href: string) {
  if (href === "/desk" || href === "/admin") return path === href;
  return path === href || path.startsWith(`${href}/`);
}

export async function DeskNav({ user, brand }: { user: SessionUser; brand: Brand }) {
  const path = (await headers()).get("x-pathname") || "";
  const links = [
    { href: "/desk", label: "Desk" },
    { href: "/desk/slips", label: "Slips" },
    ...(can(user, "slips.write.all") ? [{ href: "/desk/slips/new", label: "Enter a score" }] : []),
    { href: "/desk/folder", label: "Folder" },
    { href: "/desk/calendar", label: "Calendar" },
    { href: "/desk/guide", label: "Guide" },
    { href: "/desk/export", label: "CSV" },
    { href: "/desk/notices", label: "Notices" },
    { href: "/desk/profile", label: "Profile" },
  ];
  return (
    <aside className="side">
      <Link className="brand" href="/">
        <span className="mark" aria-hidden="true">S</span>
        {brand.companyName}
      </Link>
      <p className="muted" style={{ margin: "0.6rem 0 0" }}>{user.name}</p>
      <p className="kicker">{user.role === "USER" ? user.learnerName || "No learner name" : user.title || user.role}</p>
      <nav aria-label="Desk">
        {links.map((item) => (
          <Link key={item.href} className={active(path, item.href) ? "nav-link active" : "nav-link"} href={item.href}>
            {item.label}
          </Link>
        ))}
        {user.role !== "USER" ? <Link className={active(path, "/admin") ? "nav-link active" : "nav-link"} href="/admin">Admin</Link> : null}
        <ThemeToggle />
        <form action={logout}>
          <button className="btn btn-ghost" type="submit">Sign out</button>
        </form>
      </nav>
    </aside>
  );
}

export async function AdminNav({ user, brand }: { user: SessionUser; brand: Brand }) {
  const path = (await headers()).get("x-pathname") || "";
  const links = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/slips", label: "Slips" },
    { href: "/admin/filings", label: "Filings" },
    { href: "/admin/charts", label: "Charts" },
    { href: "/admin/users", label: "Accounts" },
    { href: "/admin/roles", label: "Roles" },
    { href: "/admin/permissions", label: "Permissions" },
    { href: "/admin/jobs", label: "SCORE_PCT" },
    { href: "/admin/settings", label: "Settings" },
    { href: "/admin/audit", label: "Audit" },
    { href: "/admin/blog", label: "Blog" },
    { href: "/admin/messages", label: "Messages" },
    { href: "/admin/quotes", label: "Quotes" },
    { href: "/admin/pricing", label: "Pricing" },
    { href: "/admin/stamps", label: "Stamps" },
    { href: "/admin/notices", label: "Notices" },
    { href: "/admin/export", label: "CSV" },
  ];
  return (
    <aside className="side">
      <Link className="brand" href="/admin">
        <span className="mark" aria-hidden="true">S</span>
        {brand.deskName}
      </Link>
      <p className="muted" style={{ margin: "0.6rem 0 0" }}>{user.name} · {user.role}</p>
      <nav aria-label="Admin">
        {links.map((item) => (
          <Link key={item.href} className={active(path, item.href) ? "nav-link active" : "nav-link"} href={item.href}>
            {item.label}
          </Link>
        ))}
        <Link className="nav-link" href="/desk">Parent desk</Link>
        <Link className="nav-link" href="/">Public site</Link>
        <ThemeToggle />
        <form action={logout}>
          <button className="btn btn-ghost" type="submit">Sign out</button>
        </form>
      </nav>
    </aside>
  );
}
