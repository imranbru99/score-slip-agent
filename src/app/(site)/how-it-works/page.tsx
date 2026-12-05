import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "How it works",
  "A teacher types a subject, a correct count, and a total. SCORE_PCT files the percent line for the learner name on the slip.",
);

const steps = [
  {
    title: "Sign in as staff",
    body: "A room teacher uses a staff account. A parent account cannot enter scores. There is no separate child login to mix up the desk.",
  },
  {
    title: "Type three facts",
    body: "Subject, correct count, and total. Add the learner name as text, the day, and the period. Reading, 18 correct, total 20 is a complete slip.",
  },
  {
    title: "Let SCORE_PCT stamp the line",
    body: "The job writes “correct of total, percent percent.” For the Reading slip that line is 18 of 20, 90 percent. If scoreEnabled is off, the job skips and leaves stored lines alone.",
  },
  {
    title: "The parent opens one folder",
    body: "The parent account stores one learner name. The folder lists slips whose learner name matches that text. A different name stays out of that folder.",
  },
];

export default function HowPage() {
  return (
    <article className="wrap">
      <PageHero
        kicker="How it works"
        title="Four moves from paper to stamp"
        lede="The desk is small on purpose. A count goes in. A line comes out. The parent reads the line for one name."
      />
      <ol className="grid-2 section" style={{ paddingTop: 0 }}>
        {steps.map((step, index) => (
          <li key={step.title} className="panel" style={{ listStyle: "none" }}>
            <p className="kicker">Step {index + 1}</p>
            <h2>{step.title}</h2>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
      <p className="narrow"><Link href="/the-line">Read the exact shape of the filed line</Link></p>
    </article>
  );
}
