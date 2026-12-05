import type { Metadata } from "next";
import { PageHero, Stamp } from "@/components/bits";
import { prisma } from "@/lib/db";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Stamp book",
  "The words Harbor Room stamps on a folder: FILED, SCORE, and FOLDER, each with a short phrase.",
);

export default async function StampsPage() {
  const stamps = await prisma.stamp.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } });
  return (
    <article className="wrap">
      <PageHero
        kicker="Stamp book"
        title="Ink the desk already uses"
        lede="Stamps are short phrases stored as text. They are not images and they are not uploaded files."
      />
      <div className="grid-3 section" style={{ paddingTop: 0 }}>
        {stamps.map((stamp) => (
          <article key={stamp.id} className="panel">
            <Stamp>{stamp.label}</Stamp>
            <p>{stamp.phrase}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
