import Link from "next/link";
import type { Project } from "@/lib/site";

export function ProjectCard({ project }: { project: Project }) {
  const live = project.status === "live";

  return (
    <article className="group relative flex h-full flex-col rounded-md border border-rule bg-surface p-6 transition-colors hover:border-rule-strong">
      <p className="eyebrow flex items-center gap-2">
        {live ? <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" /> : null}
        {project.status}
      </p>
      <h3 className="mt-3 text-2xl">
        <Link
          href={project.href}
          className="no-underline after:absolute after:inset-0 after:content-['']"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 leading-relaxed text-ink-muted">{project.summary}</p>

      {project.question ? (
        <p className="mt-4 border-l border-rule-strong pl-4 font-serif text-[0.95rem] italic leading-relaxed text-ink-muted">
          {project.question}
        </p>
      ) : null}

      {project.highlights ? (
        <ul className="mt-4 space-y-1 text-sm text-ink-muted">
          {project.highlights.map((item) => (
            <li key={item} className="before:mr-2 before:text-ink-faint before:content-['—']">
              {item}
            </li>
          ))}
        </ul>
      ) : null}

      <span
        aria-hidden="true"
        className="mt-auto self-end pt-6 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
      >
        →
      </span>
    </article>
  );
}
