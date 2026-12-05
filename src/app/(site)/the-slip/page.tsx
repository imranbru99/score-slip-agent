import type { Metadata } from "next";
import { PageHero, Stamp } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "The slip",
  "A score slip records subject, learner name, correct count, total, day, and period. SCORE_PCT adds the filed line.",
);

export default function SlipPage() {
  return (
    <article className="wrap">
      <PageHero
        kicker="The slip"
        title="What sits on the manila card"
        lede="A slip is a small record. It does not store a photo, a scan, or a login for the learner."
      />
      <div className="narrow prose">
        <ul>
          <li>Subject, such as Reading.</li>
          <li>Learner name, stored as text, such as June Pell.</li>
          <li>Correct count and total. The correct count cannot rise above the total.</li>
          <li>Day and period, so the folder can show when the paper was taken.</li>
          <li>A short note from the teacher, optional.</li>
          <li>The filed line, written by SCORE_PCT, such as 18 of 20, 90 percent.</li>
        </ul>
        <Stamp>18 of 20, 90 percent.</Stamp>
        <p>
          Until the job runs, the slip can sit without a line. After the job, the line is the public face of the count.
          Editing the counts clears the old line and asks SCORE_PCT to file the new one.
        </p>
      </div>
    </article>
  );
}
