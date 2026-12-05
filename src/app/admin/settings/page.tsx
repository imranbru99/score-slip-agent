import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return (
    <div className="narrow">
      <p className="kicker">Settings</p>
      <h1>Desk flags</h1>
      <Flash saved={query.saved} error={query.error} />
      <form action={saveSettings} className="fields">
        <label>Company name<input name="companyName" defaultValue={map.companyName || "Score Slip"} /></label>
        <label>Support email<input name="supportEmail" type="email" defaultValue={map.supportEmail || "hello@scoreslip.test"} /></label>
        <label>Desk name<input name="deskName" defaultValue={map.deskName || "Harbor desk"} /></label>
        <label>Room name<input name="roomName" defaultValue={map.roomName || "Harbor Room"} /></label>
        <label className="check">
          <input type="checkbox" name="scoreEnabled" defaultChecked={map.scoreEnabled !== "false"} />
          scoreEnabled — SCORE_PCT files lines only while this is on
        </label>
        <button className="btn btn-stamp" type="submit">Save settings</button>
      </form>
    </div>
  );
}
