import type { Metadata } from "next";
import { DesignRationale } from "@/components/steelman/DesignRationale";
import { SteelmanLab } from "@/components/steelman/SteelmanLab";
import { getProject } from "@/lib/site";

const project = getProject("steelman");

export const metadata: Metadata = {
  title: project.title,
  description: project.summary,
};

export default function SteelmanPage() {
  return (
    <div className="space-y-16">
      <header className="max-w-4xl">
        <p className="eyebrow">Interactive prototype · Steelman Lab</p>
        <h1 className="mt-4 text-4xl leading-[1.15] sm:text-5xl">
          Can a machine help you understand a view you reject, <em>without</em> doing the
          understanding for you?
        </h1>
        <div className="mt-8 grid gap-6 text-lg leading-relaxed text-ink-muted md:grid-cols-2 md:gap-10">
          <p>
            AI summaries of a disagreement are fluent, balanced, and frictionless, and that is
            the problem. Reading a tidy &ldquo;both sides&rdquo; digest asks nothing of you, and it tends to
            flatten the other view into its most familiar, easiest-to-dismiss form.
          </p>
          <p>
            This lab tests the opposite design. You state a claim you hold, then draft the
            strongest case against it before the model offers its own. The gap between the two
            versions, and the assumptions underneath them, is where perspective-taking gets
            practised rather than outsourced.
          </p>
        </div>
      </header>

      <DesignRationale />

      <section aria-label="Steelman Lab instrument" className="border-t border-rule pt-10">
        <SteelmanLab />
      </section>
    </div>
  );
}
