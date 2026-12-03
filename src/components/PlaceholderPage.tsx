import Link from "next/link";
import type { Project } from "@/lib/site";
import { LabTag } from "./LabTag";

type PlaceholderPageProps = {
  project: Project;
  plannedFeatures: readonly string[];
};

export function PlaceholderPage({ project, plannedFeatures }: PlaceholderPageProps) {
  return (
    <article className="max-w-3xl">
      <p className="eyebrow">{project.status}</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">{project.title}</h1>
      <p className="mt-6 text-xl leading-relaxed text-ink-muted">
        {project.summary}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.labs.map((lab) => (
          <LabTag key={lab} lab={lab} />
        ))}
      </div>

      <section aria-labelledby="planned-heading" className="mt-14 border-t border-rule pt-8">
        <h2 id="planned-heading" className="text-2xl">
          What this will be
        </h2>
        <ul className="mt-5 space-y-3 leading-relaxed text-ink-muted">
          {plannedFeatures.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span aria-hidden="true" className="text-ink-faint">—</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-14 rounded-md border border-dashed border-rule-strong bg-surface px-5 py-4 text-sm text-ink-muted">
        This prototype is under construction.{" "}
        <Link href="/" className="text-ink">
          Back to the index
        </Link>
        .
      </p>
    </article>
  );
}
