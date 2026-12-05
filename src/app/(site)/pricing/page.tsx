import type { Metadata } from "next";
import { PageHero } from "@/components/bits";
import { prisma } from "@/lib/db";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Pricing",
  "Posted desk rates for a single folder, a room teacher, and a school cabinet. This install does not take payment.",
);

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } });
  return (
    <article className="wrap">
      <PageHero
        kicker="Pricing"
        title="Rates posted on the board"
        lede="These figures describe the desk. This install does not run a checkout, send a receipt, or store a card."
      />
      <div className="grid-3 section" style={{ paddingTop: 0 }}>
        {plans.map((plan) => (
          <article key={plan.id} className={plan.highlighted ? "folder" : "panel"}>
            <p className="kicker">{plan.period}</p>
            <h2>{plan.name}</h2>
            <p className="count" style={{ fontSize: "2.2rem" }}>{plan.priceText}</p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").filter(Boolean).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </article>
  );
}
