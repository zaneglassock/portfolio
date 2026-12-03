import Link from "next/link";
import type { Project } from "@/lib/site";
import { LabTag } from "./LabTag";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-md border border-rule bg-surface p-6 transition-colors hover:border-rule-strong">
      <p className="eyebrow">{project.status}</p>
      <h3 className="mt-3 text-2xl">
        <Link
          href={project.href}
          className="no-underline after:absolute after:inset-0 after:content-['']"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 leading-relaxed text-ink-muted">{project.summary}</p>

      {project.highlights ? (
        <ul className="mt-4 space-y-1 text-sm text-ink-muted">
          {project.highlights.map((item) => (
            <li key={item} className="before:mr-2 before:text-ink-faint before:content-['—']">
              {item}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <div className="flex flex-wrap gap-2">
          {project.labs.map((lab) => (
            <LabTag key={lab} lab={lab} />
          ))}
        </div>
        <span
          aria-hidden="true"
          className="text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
        >
          →
        </span>
      </div>
    </article>
  );
}
