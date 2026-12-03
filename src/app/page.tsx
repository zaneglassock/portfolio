import Link from "next/link";
import { LabTag } from "@/components/LabTag";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { getProject, labs, projectsBySection } from "@/lib/site";

export default function Home() {
  const prototypes = projectsBySection("prototype");
  const fieldWork = projectsBySection("field");
  const toolkit = getProject("toolkit");

  return (
    <div className="space-y-24">
      {/* Thesis */}
      <header className="max-w-4xl">
        <p className="eyebrow">Thesis</p>
        <h1 className="mt-4 text-4xl leading-[1.15] sm:text-5xl lg:text-6xl">
          Placeholder thesis: conversational systems should add{" "}
          <em>productive friction</em> to how people reason together, not
          remove it.
        </h1>
        <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-ink-muted">
          Placeholder: two or three sentences on the through-line connecting
          field dialogue work, interactive prototypes, and the questions they
          raise for human–AI sensemaking.
        </p>
      </header>

      {/* Lab routing */}
      <Section
        id="labs"
        eyebrow="Research fit"
        title="Three lenses on the same question"
      >
        <ul className="grid gap-10 sm:grid-cols-3">
          {labs.map((lab) => (
            <li key={lab.id}>
              <LabTag lab={lab.id} />
              <p className="mt-4 leading-relaxed text-ink-muted">{lab.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Interactive prototypes */}
      <Section
        id="prototypes"
        eyebrow="Interactive prototypes"
        title="Working models you can push on"
        lede="Small, inspectable tools that make an argument about how dialogue systems should behave."
      >
        {/* TODO: 60s video embeds per prototype. */}
        <div className="grid gap-6 md:grid-cols-3">
          {prototypes.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      {/* Field testbeds */}
      <Section
        id="field"
        eyebrow="Field testbeds"
        title="Built for real conversations"
        lede="Tools and pipelines deployed with community dialogue programs, written up as engineering case studies."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {fieldWork.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      {/* Toolkit feature */}
      <Section id="toolkit" eyebrow="Publication" title={toolkit.title}>
        <div className="grid gap-8 rounded-md border border-rule bg-surface p-8 sm:grid-cols-[2fr_1fr] sm:p-10">
          <p className="text-lg leading-relaxed text-ink-muted">
            {toolkit.summary}
          </p>
          <div className="flex flex-col gap-3 text-sm sm:items-end sm:justify-end">
            <Link href={toolkit.href} className="text-ink">
              Read the web edition →
            </Link>
            {/* TODO: link the PDF once it's in /public. */}
            <span className="text-ink-faint">PDF coming soon</span>
          </div>
        </div>
      </Section>
    </div>
  );
}
