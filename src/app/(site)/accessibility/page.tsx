import type { Metadata } from "next";
import { PageHero } from "@/components/bits";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "Accessibility",
  "Score Slip uses labeled fields, a skip link, keyboard focus, and a dark or light folder with stamp contrast.",
);

export default function AccessibilityPage() {
  return (
    <article className="wrap prose">
      <PageHero
        kicker="Accessibility"
        title="A folder you can read and reach"
        lede="The desk is built as text, buttons, and tables. A score never depends on seeing a photograph."
      />
      <div className="narrow" style={{ paddingBottom: "2rem" }}>
        <p>Every form control has a visible label. Buttons say what they do. A skip link jumps to the main content. Focus outlines stay visible on the stamp color in both themes.</p>
        <p>The dark folder and the light folder keep manila and black far enough apart to read the filed line. If motion bothers you, the stamp sits flat when the system asks for reduced motion.</p>
        <p>There is no camera and no image-only score. The line 18 of 20, 90 percent is text, so a screen reader can speak it. Tables include column headings.</p>
        <p>If a page blocks you, write the Harbor desk through the contact form and name the page and the barrier.</p>
      </div>
    </article>
  );
}
