import type { Metadata } from "next";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";
import { loadBrand } from "@/lib/settings";

export const metadata: Metadata = pageMeta(
  "Features",
  "Score slips, a SCORE_PCT job, one learner name per parent, CSV export, roles, and a dark or light folder.",
);

export default async function FeaturesPage() {
  const brand = await loadBrand();
  const items = [
    ["Subject, correct, total", "Those three fields are the score. The percent is computed, not typed."],
    ["SCORE_PCT", "The job files the line in the form correct of total, percent percent. Run it from the admin button or with npm run jobs."],
    ["scoreEnabled", brand.scoreEnabled ? "The flag is on for this install. Turning it off makes the job skip." : "The flag is off. SCORE_PCT will skip until an admin turns it on."],
    ["One learner name", "The parent account stores a single name as text. Slips link by that text. No child account is created."],
    ["No camera", "Nothing on this desk captures a photo of a paper or a face."],
    ["Roles", "Admin, staff, and parent. Staff may enter scores. Staff cannot edit roles or delete users."],
    ["CSV", "Download the slip register, including the filed line, from the desk or the admin export."],
    ["Dark and light", "The folder switches between a lit manila sheet and a dark cabinet. The stamp stays readable."],
    ["Journal and audit", "Essays explain the desk. The audit log records sign-ins, slip edits, and job runs."],
  ];
  return (
    <article className="wrap">
      <PageHero
        kicker="Features"
        title="What the desk actually does"
        lede="Each feature stays close to the slip: a count, a line, and the person allowed to see that line."
      />
      <div className="grid-3 section" style={{ paddingTop: 0 }}>
        {items.map(([title, body]) => (
          <article key={title} className="panel">
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
