import type { Metadata } from "next";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "About",
  "Score Slip is the filing desk at Harbor Room, where teachers stamp a correct count and a total for one learner name.",
);

export default function AboutPage() {
  return (
    <article className="wrap prose">
      <PageHero
        kicker="About"
        title="Harbor Room keeps the paper"
        lede="Score Slip is the desk used by the after-school wing at North Wharf. Teachers file a manila slip. Parents read the stamped line for one learner."
      />
      <div className="narrow section" style={{ paddingTop: 0 }}>
        <p>
          Ada Crowe runs the desk. Eli Navarro teaches the morning papers. Mara Pell holds the parent account for June Pell.
          The learner name on that account is the text June Pell. Slips with that same text land in her folder.
        </p>
        <p>
          The desk does not open a login for a child. It does not point a camera at a worksheet. A person types the subject,
          the number correct, and the total. SCORE_PCT writes the line when the scoreEnabled flag is on.
        </p>
        <p>
          The Reading slip in the seed is 18 correct of 20. The filed line is 18 of 20, 90 percent. That line is a fraction
          turned into a percent. It is not a rank, a comment on character, or a transcript.
        </p>
        <p>
          Dark and light folders share the same records. The palette is manila paper and a black stamp, so a filed line
          still looks like ink on a folder tab when the room lights change.
        </p>
      </div>
    </article>
  );
}
