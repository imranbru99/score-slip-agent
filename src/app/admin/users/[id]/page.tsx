import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const [user, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!user) notFound();
  const admin = isAdmin(actor);
  return (
    <div className="narrow">
      <p className="kicker">{user.role.name}</p>
      <h1>{user.name}</h1>
      <Flash saved={query.saved} error={query.error} />
      <UserForm
        id={user.id}
        name={user.name}
        email={user.email}
        phone={user.phone}
        title={user.title}
        roomLabel={user.roomLabel}
        learnerName={user.learnerName}
        roleId={user.roleId}
        active={user.active}
        notifyOnFile={user.notifyOnFile}
        roles={roles}
        staffLocked={!admin}
      />
      {admin ? (
        <form action={deleteUser} className="panel" style={{ marginTop: "1rem" }}>
          <h2>Delete account</h2>
          <p>Staff cannot use this action. Admins cannot remove the last active admin or their own account.</p>
          <input type="hidden" name="id" value={user.id} />
          <label className="check"><input type="checkbox" name="confirm" /> Confirm deletion</label>
          <button className="btn btn-danger" type="submit">Delete account</button>
        </form>
      ) : (
        <p className="note-wait">Staff accounts cannot delete users.</p>
      )}
    </div>
  );
}
