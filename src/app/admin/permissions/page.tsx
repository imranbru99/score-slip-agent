import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export default async function PermissionsPage() {
  await requireStaff();
  const roles = await prisma.role.findMany({
    include: { permissions: { include: { permission: true } } },
    orderBy: { name: "asc" },
  });
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  return (
    <div>
      <p className="kicker">Permissions</p>
      <h1>Who holds which key</h1>
      <p>This grid is a reading of the database. Changing it happens on the role page, and only an admin can save.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Permission</th>
              {roles.map((role) => <th key={role.id}>{role.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>{permission.name}<div className="muted">{permission.key}</div></td>
                {roles.map((role) => {
                  const held = role.permissions.some((row) => row.permissionId === permission.id);
                  return <td key={role.id}>{held ? "Yes" : ""}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
