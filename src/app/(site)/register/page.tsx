import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth-forms";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Register",
  "Open a parent account with one learner name stored as text. Score Slip does not create a child login.",
);

export default function RegisterPage() {
  return (
    <article className="wrap">
      <PageHero
        kicker="Register"
        title="Open a parent folder"
        lede="You will store one learner name as text. That name is how slips find this account. No child password is created."
      />
      <div className="narrow panel">
        <RegisterForm />
        <p style={{ marginTop: "1rem" }}>Already on the desk? <Link href="/login">Sign in</Link>.</p>
      </div>
    </article>
  );
}
