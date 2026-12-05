"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Georgia, serif", background: "#f3e6c8", color: "#161616" }}>
        <main id="main" style={{ maxWidth: 640, margin: "0 auto", padding: "3rem 1.2rem" }}>
          <p style={{ letterSpacing: "0.14em", textTransform: "uppercase" }}>Score Slip</p>
          <h1>The folder could not open</h1>
          <p>The app failed before the page could draw. Filed score lines are unchanged.</p>
          {error.digest ? <p>Reference {error.digest}</p> : null}
          <button
            type="button"
            onClick={() => reset()}
            style={{ padding: "0.55rem 1rem", background: "#111111", color: "#f4e4c4", border: 0 }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
