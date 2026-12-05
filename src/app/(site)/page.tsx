import Link from "next/link";
import { Stamp } from "@/components/bits";
import { BLURB, PRODUCT } from "@/lib/copy";
import { prisma } from "@/lib/db";
import { appUrl } from "@/lib/seo";
import { loadBrand } from "@/lib/settings";

export default async function HomePage() {
  const brand = await loadBrand();
  const [reading, quotes, plans] = await Promise.all([
    prisma.scoreSlip.findFirst({
      where: { subject: "Reading", correctCount: 18, totalCount: 20, learnerName: "June Pell" },
    }),
    prisma.quote.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 3 }),
    prisma.pricingPlan.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" }, take: 3 }),
  ]);
  const line = reading?.filedLine || "18 of 20, 90 percent.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: brand.companyName || PRODUCT,
    applicationCategory: "EducationalApplication",
    description: BLURB,
    url: appUrl(),
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="section hero-grid">
        <div>
          <p className="kicker">{brand.roomName}</p>
          <h1>A manila slip, stamped in black</h1>
          <p className="lede">
            A teacher enters a subject, how many answers were correct, and how many questions were on the paper.
            SCORE_PCT files one line. The parent account sees slips for one learner name stored as text.
          </p>
          <div className="cluster">
            <Link className="btn btn-stamp" href="/how-it-works">See how a slip is filed</Link>
            <Link className="btn btn-line" href="/login">Open the desk</Link>
          </div>
        </div>
        <article className="folder">
          <p className="kicker">Filed sample</p>
          <h2>Reading</h2>
          <p>Learner name: June Pell</p>
          <p>18 correct of 20</p>
          <Stamp>{line}</Stamp>
          <p className="muted">
            {brand.scoreEnabled
              ? "scoreEnabled is on, so SCORE_PCT may file lines."
              : "scoreEnabled is off, so SCORE_PCT leaves filed lines unchanged."}
          </p>
        </article>
      </section>
      <section className="section grid-3">
        <article className="panel">
          <h2>The teacher</h2>
          <p>Staff enter the subject, the correct count, and the total. The learner is a name on the slip, not an account.</p>
        </article>
        <article className="panel">
          <h2>The parent</h2>
          <p>One account holds one learner name. Slips with that exact text appear in the folder. Children do not sign in.</p>
        </article>
        <article className="panel">
          <h2>No camera</h2>
          <p>Score Slip does not take photos of papers. The counts are typed. The line is arithmetic, then a stamp.</p>
        </article>
      </section>
      <section className="section">
        <p className="kicker">Rates on the board</p>
        <div className="grid-3">
          {plans.map((plan) => (
            <article key={plan.id} className="panel">
              <h3>{plan.name}</h3>
              <p className="count" style={{ fontSize: "2rem" }}>{plan.priceText}</p>
              <p>{plan.description}</p>
            </article>
          ))}
        </div>
        <p><Link href="/pricing">Read the full board</Link></p>
      </section>
      <section className="section">
        <p className="kicker">From the room</p>
        <div className="grid-3">
          {quotes.map((quote) => (
            <blockquote key={quote.id} className="panel">
              <p>{quote.quote}</p>
              <p className="muted">{quote.name}, {quote.role}</p>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
