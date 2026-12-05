import type { Metadata } from "next";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Disclaimer",
  "Score Slip files a typed count. It is not an official transcript, a diagnosis, or a camera record of a paper.",
);

export default function DisclaimerPage() {
  return (
    <article className="wrap prose">
      <PageHero
        kicker="Disclaimer"
        title="A stamp is not a transcript"
        lede="The line helps a parent see one paper. It does not replace a school record or a teacher conversation."
      />
      <div className="narrow" style={{ paddingBottom: "2rem" }}>
        <p>SCORE_PCT rounds the correct count divided by the total. 18 of 20 becomes 90 percent. That arithmetic can be wrong if the typed counts were wrong. Check the paper if the line surprises you.</p>
        <p>The desk does not diagnose learning needs, rank learners against each other, or decide placement. It does not watch a room. There is no camera.</p>
        <p>North Wharf names in the sample data are part of this install so the folder has a real Reading slip to open. They are not a claim about a particular student outside this database.</p>
      </div>
    </article>
  );
}
