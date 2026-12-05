import type { Metadata } from "next";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Privacy",
  "Score Slip stores accounts, one learner name as text, and typed score counts in SQLite. It does not use a camera or a child login.",
);

export default function PrivacyPage() {
  return (
    <article className="wrap prose">
      <PageHero
        kicker="Privacy"
        title="What the folder stores"
        lede="The desk keeps the smallest set of facts that make a slip readable by the right parent."
      />
      <div className="narrow" style={{ paddingBottom: "2rem" }}>
        <h2>Accounts</h2>
        <p>An account holds a name, an email, a password hash, a phone if you add one, a title, a room label, and one learner name as text. Passwords are hashed with bcrypt. Sessions are httpOnly JWT cookies signed with HS256. The cookie lasts seven days.</p>
        <h2>Scores</h2>
        <p>A slip holds a subject, a correct count, a total, a day, a period, an optional note, and the filed line written by SCORE_PCT. The learner name on the slip is text. It is not a separate person record with a login.</p>
        <h2>What this desk does not collect</h2>
        <p>There is no camera, no photo upload, no child account, no payment card, and no outbound email. Contact notes stay in the local database until someone marks them handled.</p>
        <h2>Who can read a slip</h2>
        <p>Staff and admins can read the cabinet. A parent reads slips that match the learner name on that parent account. Admins can read the audit log, which records sign-ins, edits, and job runs.</p>
        <h2>Where it lives</h2>
        <p>This install uses SQLite in prisma/dev.db. There is no Redis cache and no third-party model call. If you run the app yourself, you hold that file.</p>
      </div>
    </article>
  );
}
