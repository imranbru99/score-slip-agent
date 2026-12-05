import Link from "next/link";
import { requireUser } from "@/server/session";

export default async function ExportPage() {
  const user = await requireUser();
  return (
    <article>
      <p className="kicker">CSV</p>
      <h1>Download the slip register</h1>
      <p>
        {user.role === "USER"
          ? "This file includes slips whose learner name matches the name stored on your account."
          : "This file includes every slip you are allowed to export."}
      </p>
      <p>Columns: day, subject, learner, correct, total, percent, filed line, filed, period, note, entered by, and email.</p>
      <Link className="btn btn-stamp" href="/api/slips/export">Download score-slips.csv</Link>
    </article>
  );
}
