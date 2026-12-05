import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Server error", "The Score Slip desk hit a server problem. Filed lines already stored are unchanged.");

export default function ServerErrorPage() {
  return (
    <article className="wrap narrow section">
      <p className="kicker">Score Slip</p>
      <h1>The desk could not finish that request</h1>
      <p>Something failed on the server while this page was handling work. Slips that were already filed keep their lines. Try the desk again, or return home.</p>
      <div className="cluster">
        <Link className="btn btn-stamp" href="/desk">Desk</Link>
        <Link className="btn btn-line" href="/">Home</Link>
      </div>
    </article>
  );
}
