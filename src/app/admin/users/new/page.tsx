import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { requirePermission } from "@/server/session";

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const parent = roles.find((role) => role.name === "USER");
  return (
    <div className="narrow">
      <p className="kicker">Accounts</p>
      <h1>New account</h1>
      <UserForm roles={roles} staffLocked={!isAdmin(actor)} roleId={parent?.id} active notifyOnFile />
    </div>
  );
}
