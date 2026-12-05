import { NextResponse } from "next/server";
import { slipsCsv } from "@/lib/csv";
import { can } from "@/lib/permissions";
import { listSlips, slipScope } from "@/lib/slips";
import { getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  if (user.role !== "USER" && !can(user, "export.slips")) {
    return NextResponse.json({ error: "Export is closed for this account." }, { status: 403 });
  }
  const slips = await listSlips(slipScope(user));
  const body = slipsCsv(slips);
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"score-slips.csv\"",
    },
  });
}
