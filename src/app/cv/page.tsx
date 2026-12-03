import type { Metadata } from "next";
import type { ReactNode } from "react";
import { EntryList } from "@/components/EntryList";
import { PrintButton } from "@/components/PrintButton";
import {
  awards,
  campusEngagement,
  communityService,
  contact,
  education,
  experience,
  presentations,
  press,
  researchProjects,
  skills,
} from "@/lib/profile";
import { projectsBySection, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Curriculum vitae of Zane Glassock: Cognitive Science at Columbia University, dialogue and trust research, and civic practice.",
};

export default function CvPage() {
  const instruments = projectsBySection("artifact").map((p) => ({
    title: p.title,
    org: p.status === "live" ? "Live at zaneglassock.com" : "In development",
    description: p.summary,
    href: p.href,
  }));

  return (
    <article className="mx-auto max-w-3xl print:max-w-none print:text-[10pt]">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-6 print:pb-2">
        <div>
          <h1 className="text-5xl print:text-[24pt]">{siteConfig.name}</h1>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-sm text-ink-muted print:mt-1">
            <a href={`mailto:${contact.email}`} className="text-ink-muted">
              {contact.email}
            </a>
            <span aria-hidden="true" className="text-ink-faint">·</span>
            <span>zaneglassock.com</span>
            <span aria-hidden="true" className="text-ink-faint">·</span>
            <a href={contact.linkedin} className="text-ink-muted">
              linkedin.com/in/zaneglassock
            </a>
          </p>
        </div>
        <PrintButton />
      </header>

      <div className="mt-10 space-y-10 print:mt-4 print:space-y-4">
        <CvSection title="Education">
          <div className="grid gap-1 border-y border-rule py-4 sm:grid-cols-[1fr_auto] sm:gap-x-6 print:py-2">
            <p className="font-medium text-ink">{education.school}</p>
            <p className="font-mono text-xs text-ink-faint sm:pt-1 sm:text-right">
              {education.period}
              <span className="block sm:mt-0.5">{education.location}</span>
            </p>
            <p className="text-ink-muted italic sm:col-span-2">
              {education.degree}. GPA {education.gpa}.
            </p>
            <p className="text-sm leading-relaxed text-ink-muted sm:col-span-2">
              <span className="text-ink">Research interests:</span> {education.interests}.
            </p>
          </div>
        </CvSection>

        <CvSection title="Awards & honors">
          <EntryList entries={awards} />
        </CvSection>

        <CvSection title="Professional & academic experience">
          <EntryList entries={experience} orgStyle="below" />
        </CvSection>

        <CvSection title="Selected research projects">
          <EntryList entries={researchProjects} />
        </CvSection>

        <CvSection title="Presentations">
          <EntryList entries={presentations} />
        </CvSection>

        <CvSection title="Interactive research instruments">
          <EntryList entries={instruments} />
        </CvSection>

        <CvSection title="Press">
          <EntryList entries={press} />
        </CvSection>

        <CvSection title="Community service & civic leadership">
          <EntryList entries={communityService} orgStyle="below" />
        </CvSection>

        <CvSection title="Campus engagement">
          <EntryList entries={campusEngagement} orgStyle="below" />
        </CvSection>

        <CvSection title="Skills">
          <p className="border-y border-rule py-4 text-sm leading-relaxed text-ink-muted print:py-2">
            {skills.join(" · ")}
          </p>
        </CvSection>
      </div>
    </article>
  );
}

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-sans text-xs tracking-[0.14em] text-ink-faint uppercase print:mb-1 print:break-after-avoid print:text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}
