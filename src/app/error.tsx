"use client";

import Link from "next/link";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap narrow" style={{ padding: "2rem 0" }}>
      <p className="kicker">Score Slip</p>
      <h1>This page did not open</h1>
      <p>The desk hit a problem while drawing this view. Score slips already filed stay in the folder.</p>
      {error.digest ? <p className="muted">Reference {error.digest}</p> : null}
      <div className="cluster">
        <button className="btn btn-stamp" type="button" onClick={() => reset()}>Try again</button>
        <Link className="btn btn-line" href="/">Home</Link>
      </div>
    </main>
  );
}
