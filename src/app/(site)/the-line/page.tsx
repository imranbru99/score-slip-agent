import type { Metadata } from "next";
import { PageHero, Stamp } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "The line",
  "SCORE_PCT files a line in the form correct of total, percent percent. Eighteen of twenty is 18 of 20, 90 percent.",
);

export default function LinePage() {
  return (
    <article className="wrap">
      <PageHero
        kicker="The line"
        title="How SCORE_PCT writes the stamp"
        lede="The filed line is always the same shape: the correct count, the word of, the total, a comma, the percent, and the word percent."
      />
      <div className="narrow prose">
        <Stamp>18 of 20, 90 percent.</Stamp>
        <p>
          Eighteen divided by twenty is nine tenths. Nine tenths is 90 percent, rounded to the nearest whole number.
          The job does not ask anyone to type 90. It computes the percent from the two counts and writes the sentence.
        </p>
        <p>
          A total of zero is rejected. A correct count above the total is rejected. Counts are whole numbers from a total of 1 through 500.
          The Reading seed uses 18 and 20, so the stored line is exactly 18 of 20, 90 percent.
        </p>
        <p>
          When scoreEnabled is off, SCORE_PCT records a skip. Lines already filed stay as they were. When the flag is on again,
          an admin can run the job from the admin button, or someone can run npm run jobs on the install.
        </p>
      </div>
    </article>
  );
}
