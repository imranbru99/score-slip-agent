import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth-forms";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";
import { safeNextPath } from "@/lib/validators";

export const metadata: Metadata = pageMeta("Sign in", "Sign in to the Score Slip desk with your parent, staff, or admin account.");

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const query = await searchParams;
  const next = safeNextPath(query.next);
  return (
    <article className="wrap">
      <PageHero
        kicker="Sign in"
        title="Open your folder"
        lede="Parents, teachers, and the desk lead use the same door. The role decides what you can change."
      />
      <div className="narrow panel">
        <LoginForm next={next} />
        <p style={{ marginTop: "1rem" }}>Need a parent folder? <Link href="/register">Register one learner name</Link>.</p>
      </div>
    </article>
  );
}
