import type { Metadata } from "next";
import Link from "next/link";
import { EntryList } from "@/components/EntryList";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { education, researchAffiliations, researchProjects, researchQuestions, toolkit } from "@/lib/profile";
import { projectsBySection } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research on productive cognitive friction, epistemic humility, human–AI sensemaking, and agency in mediated dialogue.",
};

export default function ResearchPage() {
  const instruments = projectsBySection("artifact");

  return (
    <div className="space-y-20">
      <PageHeader
        eyebrow="Research"
        title={
          <>
            Designing for judgment, not just <em>answers</em>
          </>
        }
        lede={`${education.degree.split(";")[0]}, Columbia University. My research asks how informational environments and conversational technologies shape the way people weigh evidence, hold beliefs, and engage those who disagree, and what it would take to design those systems around human judgment rather than in place of it.`}
      />

      <Section id="questions" eyebrow="Questions" title="What the work is trying to find out">
        <ol className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {researchQuestions.map((q, i) => (
            <li key={q.title} className="flex gap-5">
              <span className="font-serif text-3xl leading-none text-ink-faint">{i + 1}</span>
              <div>
                <h3 className="text-2xl">{q.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{q.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="instruments"
        eyebrow="Instruments"
        title="Questions, made testable"
        lede="Each question gets a working prototype, so the argument can be experienced and examined rather than only asserted."
      >
        <ul className="divide-y divide-rule border-y border-rule">
          {instruments.map((p) => (
            <li key={p.slug} className="grid gap-3 py-6 md:grid-cols-[14rem_1fr_auto] md:gap-8">
              <p className="font-serif text-xl">
                <Link href={p.href}>{p.title}</Link>
              </p>
              <p className="font-serif italic leading-relaxed text-ink-muted">{p.question}</p>
              <p className="eyebrow md:pt-1">{p.status}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="affiliations" eyebrow="Affiliations" title="Where the work happens">
        <EntryList entries={researchAffiliations} />
      </Section>

      <Section id="projects" eyebrow="Projects" title="Selected research projects">
        <EntryList entries={researchProjects} />
      </Section>

      <Section
        id="toolkit"
        eyebrow="Translation"
        title={toolkit.title}
        lede={`${toolkit.summary} ${toolkit.context}`}
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <ol className="border-t border-rule">
            {toolkit.tools.map((tool, i) => (
              <li key={tool.path} className="flex gap-4 border-b border-rule py-2.5">
                <span className="pt-1 font-mono text-xs text-ink-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{tool.name}</span>
              </li>
            ))}
          </ol>
          <div>
            <p className="eyebrow">Contributing voices</p>
            <ul className="mt-4 space-y-3">
              {toolkit.contributors.map((c) => (
                <li key={c.name} className="text-sm leading-snug">
                  <span className="text-ink">{c.name}</span>
                  <span className="block text-ink-muted">{c.role}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm">
              <Link href="/toolkit">About the toolkit →</Link>
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
