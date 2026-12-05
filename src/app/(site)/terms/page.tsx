import type { Metadata } from "next";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Terms",
  "Terms for using the Score Slip desk: roles, the SCORE_PCT line, and the limit that staff cannot edit roles or delete users.",
);

export default function TermsPage() {
  return (
    <article className="wrap prose">
      <PageHero
        kicker="Terms"
        title="How to use this desk"
        lede="Score Slip is a filing aid for typed counts. These terms describe the install, not a contract for school credit."
      />
      <div className="narrow" style={{ paddingBottom: "2rem" }}>
        <p>Use an account only if you are the person it was opened for, or if you were asked to staff the desk. Do not share a parent password with a child in order to invent a second login. The product has no child login.</p>
        <p>Staff may enter scores. Staff may not change role permissions and may not delete users. Those actions are refused in the server, even if a form is altered.</p>
        <p>The filed line is arithmetic. Eighteen correct of twenty becomes 18 of 20, 90 percent. Do not treat that sentence as an official transcript, a placement decision, or a comment on a learner.</p>
        <p>The scoreEnabled flag can pause filing. While it is off, SCORE_PCT skips and leaves existing lines in place. Admins and staff with the settings permission can change the flag.</p>
        <p>Posted prices are descriptive. This install does not take payment. Do not send card numbers through the contact form.</p>
      </div>
    </article>
  );
}
