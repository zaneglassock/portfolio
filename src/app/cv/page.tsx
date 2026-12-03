import type { Metadata } from "next";
import type { ReactNode } from "react";
import { EntryList } from "@/components/EntryList";
import { PrintButton } from "@/components/PrintButton";
import { civicWork, education, press, researchAffiliations, writing } from "@/lib/profile";
import { projectsBySection, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV",
  description: "Curriculum vitae of Zane Glassock.",
};

export default function CvPage() {
  const instruments = projectsBySection("artifact").map((p) => ({
    title: p.title,
    org: p.status === "live" ? "Live interactive instrument" : "Interactive instrument, in development",
    description: p.summary,
  }));
  const fieldTools = projectsBySection("field").map((p) => ({
    title: p.title,
    description: p.summary,
  }));

  return (
    <article className="mx-auto max-w-3xl print:max-w-none print:text-[10.5pt]">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-6 print:pb-3">
        <div>
          <h1 className="text-5xl print:text-[26pt]">{siteConfig.name}</h1>
          <p className="mt-3 text-ink-muted print:mt-1">
            Cognitive Science, Columbia University
            <span className="mx-2 text-ink-faint">·</span>
            <span className="font-mono text-sm">zaneglassock.com</span>
          </p>
        </div>
        <PrintButton />
      </header>

      <p className="mt-8 leading-relaxed text-ink-muted print:mt-4">
        Research on how informational environments and conversational technologies shape human
        judgment, epistemic humility, and civic discourse.
      </p>

      <div className="mt-12 space-y-12 print:mt-6 print:space-y-6">
        <CvSection title="Education">
          <EntryList entries={education} />
        </CvSection>
        <CvSection title="Research & affiliations">
          <EntryList entries={researchAffiliations} />
        </CvSection>
        <CvSection title="Dialogue & civic work">
          <EntryList entries={civicWork} />
        </CvSection>
        <CvSection title="Research instruments">
          <EntryList entries={instruments} />
        </CvSection>
        <CvSection title="Facilitation tools">
          <EntryList entries={fieldTools} />
        </CvSection>
        <CvSection title="Writing">
          <EntryList entries={writing} />
        </CvSection>
        <CvSection title="Press">
          <EntryList entries={press} />
        </CvSection>
      </div>
    </article>
  );
}

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="print:break-inside-avoid-page">
      <h2 className="mb-3 font-sans text-xs tracking-[0.14em] text-ink-faint uppercase print:mb-1.5 print:text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}
