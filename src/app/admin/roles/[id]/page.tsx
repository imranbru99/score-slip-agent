import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { saveRole } from "@/server/admin-actions";
import { requireStaff } from "@/server/session";

export default async function RoleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requireStaff();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  const admin = isAdmin(actor);
  return (
    <div>
      <p className="kicker">Role</p>
      <h1>{role.name}</h1>
      <Flash saved={query.saved} error={query.error} />
      {admin ? (
        <form action={saveRole} className="fields">
          <input type="hidden" name="id" value={role.id} />
          <label>Description<textarea name="description" defaultValue={role.description} required /></label>
          <fieldset>
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label key={permission.id} className="check">
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} />
                <span><strong>{permission.name}</strong> — {permission.description}</span>
              </label>
            ))}
          </fieldset>
          <button className="btn btn-stamp" type="submit">Save role</button>
        </form>
      ) : (
        <div>
          <p>{role.description}</p>
          <p className="note-wait">Staff accounts cannot edit roles.</p>
          <ul>
            {permissions.filter((permission) => selected.has(permission.id)).map((permission) => (
              <li key={permission.id}>{permission.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
