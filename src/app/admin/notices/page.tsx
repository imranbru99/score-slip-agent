import { formatWhen } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminNoticesPage() {
  await requirePermission("notifications.read");
  const notices = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 60,
    include: { user: true },
  });
  return (
    <div>
      <p className="kicker">Notices</p>
      <h1>Notices across accounts</h1>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>When</th><th>Account</th><th>Title</th><th>Read</th></tr>
          </thead>
          <tbody>
            {notices.map((notice) => (
              <tr key={notice.id}>
                <td>{formatWhen(notice.createdAt)}</td>
                <td>{notice.user.email}</td>
                <td>{notice.title}</td>
                <td>{notice.read ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
