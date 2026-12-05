import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap narrow section">
      <p className="kicker">Score Slip</p>
      <h1>That page is not in the folder</h1>
      <p>The address does not match a public page, a desk view, or an admin view.</p>
      <Link className="btn btn-stamp" href="/">Back to the door</Link>
    </main>
  );
}
