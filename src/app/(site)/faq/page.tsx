import type { Metadata } from "next";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "FAQ",
  "Answers about SCORE_PCT, the learner name, child logins, cameras, staff limits, and the scoreEnabled flag.",
);

const faqs = [
  ["What does the teacher type?", "A subject, a correct count, and a total. The learner name is text on the same slip. Reading with 18 correct of 20 is the seeded example."],
  ["What does SCORE_PCT write?", "A line in the form correct of total, percent percent. The Reading line is 18 of 20, 90 percent."],
  ["Who can see a slip?", "Staff and admins see the cabinet. A parent sees slips whose learner name matches the one name stored on that account."],
  ["Can a child sign in?", "No. Score Slip does not create a child login. The parent account is the only family login."],
  ["Does the desk use a camera?", "No. Counts are typed. There is no photo upload and no live capture."],
  ["Can staff delete users or change roles?", "No. Those server actions accept an admin only. Staff may still enter scores and run SCORE_PCT."],
  ["What if scoreEnabled is off?", "The job records a skip and leaves filed lines where they were. Turn the flag on in settings and run the job again."],
  ["Is the line a transcript?", "No. It is a filing aid for one paper. Schools that need an official record should keep that record in their own system."],
];

export default function FaqPage() {
  return (
    <article className="wrap">
      <PageHero
        kicker="FAQ"
        title="Questions the desk already hears"
        lede="Short answers for parents and teachers who want to know what the stamp means."
      />
      <div className="narrow">
        {faqs.map(([question, answer]) => (
          <section key={question} className="panel" style={{ marginBottom: "0.8rem" }}>
            <h2>{question}</h2>
            <p>{answer}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
