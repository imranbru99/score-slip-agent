import Link from "next/link";

export default function GuidePage() {
  return (
    <article className="prose">
      <p className="kicker">Guide</p>
      <h1>How to work the desk</h1>
      <h2>Teachers</h2>
      <p>Open Enter a score. Type the subject, the correct count, the total, and the learner name as text. Choose the day. Save. If scoreEnabled is on, SCORE_PCT files a line such as 18 of 20, 90 percent.</p>
      <p>You may edit a slip. Saving clears the previous line and files the new counts. You may remove a slip after checking the confirm box.</p>
      <h2>Parents</h2>
      <p>Your account stores one learner name. The folder shows slips with that exact name. You can export those rows as CSV. You cannot enter scores, and you cannot open the admin cabinet.</p>
      <h2>What this desk refuses</h2>
      <p>There is no camera. There is no child login. Staff cannot edit roles or delete users. Those limits are enforced in the server actions.</p>
      <p><Link href="/the-line">Read the public note on the line</Link></p>
    </article>
  );
}
