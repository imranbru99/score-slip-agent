import type { Metadata } from "next";
import { Flash, PageHero } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { pageMeta } from "@/lib/seo";
import { loadBrand } from "@/lib/settings";

export const metadata: Metadata = pageMeta(
  "Contact",
  "Write to the Harbor desk about a score slip, a learner name, or the SCORE_PCT line. The form stores the note on this install.",
);

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const query = await searchParams;
  const brand = await loadBrand();
  return (
    <article className="wrap">
      <PageHero
        kicker="Contact"
        title="Write the Harbor desk"
        lede="The form keeps your note in the admin inbox. This install does not send email."
      />
      <div className="narrow">
        <Flash saved={query.saved} />
        {query.saved ? <p>The desk has the note. A person with the messages permission can mark it handled.</p> : null}
        <ContactForm />
        <p className="muted" style={{ marginTop: "1rem" }}>
          Desk mail on the board: <a href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a>.
          Product contact: Imran Ahmed, me@imrandev.bd.
        </p>
      </div>
    </article>
  );
}
