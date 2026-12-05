import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Forbidden", "This account cannot open that part of the Score Slip desk.");

export default function ForbiddenPage() {
  return (
    <article className="wrap narrow section">
      <p className="kicker">Score Slip</p>
      <h1>This folder is closed to this account</h1>
      <p>Parents stay on the desk. Role edits and user deletion stay with an admin. If you need a different door, ask the desk lead.</p>
      <div className="cluster">
        <Link className="btn btn-stamp" href="/desk">Back to the desk</Link>
        <Link className="btn btn-line" href="/">Home</Link>
      </div>
    </article>
  );
}
