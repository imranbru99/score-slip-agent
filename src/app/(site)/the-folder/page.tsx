import type { Metadata } from "next";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "The folder",
  "A parent account stores one learner name as text and sees only the slips that use that name. There is no child login.",
);

export default function FolderPage() {
  return (
    <article className="wrap">
      <PageHero
        kicker="The folder"
        title="One name on the parent account"
        lede="The folder is not a class roster and not a set of child accounts. It is the set of slips whose learner name matches the text saved on the parent."
      />
      <div className="narrow prose">
        <p>
          Mara Pell signs in as the parent. Her account stores the learner name June Pell. The Reading slip, the spelling slip,
          and the maps slip that use June Pell appear together. A slip for Theo Marsh stays with staff, because that name is different text.
        </p>
        <p>
          Changing the stored name changes which slips the folder shows. The match is exact, including spaces and letters.
          Staff still see every slip, because their work is the whole cabinet.
        </p>
        <p>
          Registration asks for the parent name and one learner name. It does not ask for a child email or a child password.
          The desk has no camera, so the folder never depends on a picture of the paper.
        </p>
      </div>
    </article>
  );
}
