import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export default async function RolesPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireStaff();
  const query = await searchParams;
  const roles = await prisma.role.findMany({ include: { _count: { select: { users: true, permissions: true } } }, orderBy: { name: "asc" } });
  return (
    <div>
      <p className="kicker">Roles</p>
      <h1>ADMIN, STAFF, and USER</h1>
      <Flash error={query.error} />
      <p>Staff cannot change these permissions. The server action refuses the save.</p>
      <div className="grid-3">
        {roles.map((role) => (
          <article key={role.id} className="panel">
            <h2><Link href={`/admin/roles/${role.id}`}>{role.name}</Link></h2>
            <p>{role.description}</p>
            <p className="muted">{role._count.users} accounts · {role._count.permissions} permissions</p>
          </article>
        ))}
      </div>
    </div>
  );
}
