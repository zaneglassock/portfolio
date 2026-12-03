import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { projectsBySection } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Interactive research instruments, dialogue facilitation tools, and writing on conversation across difference.",
};

export default function ProjectsPage() {
  return (
    <div className="space-y-20">
      <PageHeader
        eyebrow="Projects"
        title="Instruments, tools, and field work"
        lede="Interactive artifacts that make a testable argument about how conversational systems should behave, alongside the tools built for live dialogue programs."
      />

      <Section
        id="artifacts"
        eyebrow="Interactive artifacts"
        title="Empirical probes"
        lede="Each instrument isolates one design choice and asks what it does to human judgment."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {projectsBySection("artifact").map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section id="field" eyebrow="Field & civic" title="Built for real conversations">
        <div className="grid gap-6 md:grid-cols-2">
          {projectsBySection("field").map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section id="writing" eyebrow="Writing" title="Practice, written down">
        <div className="grid gap-6 md:grid-cols-2">
          {projectsBySection("writing").map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>
    </div>
  );
}
