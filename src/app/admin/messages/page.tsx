import Link from "next/link";
import { formatWhen } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function MessagesPage() {
  await requirePermission("messages.read");
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <p className="kicker">Messages</p>
      <h1>Contact notes</h1>
      <p>Notes stay on this install. The desk does not email them onward.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>When</th><th>From</th><th>Subject</th><th>Handled</th></tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message.id}>
                <td>{formatWhen(message.createdAt)}</td>
                <td>{message.name}</td>
                <td><Link href={`/admin/messages/${message.id}`}>{message.subject}</Link></td>
                <td>{message.handled ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
