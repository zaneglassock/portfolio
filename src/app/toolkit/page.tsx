import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { toolkit } from "@/lib/profile";

export const metadata: Metadata = {
  title: toolkit.title,
  description: toolkit.summary,
};

export default function ToolkitPage() {
  return (
    <div className="space-y-20">
      <PageHeader
        eyebrow="Writing · Digital toolkit · 2026"
        title={toolkit.title}
        lede={toolkit.summary}
        aside={null}
      />

      <div className="-mt-10 flex flex-wrap gap-3">
        <a
          href={toolkit.url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-ink px-5 py-2.5 text-sm text-paper no-underline"
        >
          Read the toolkit ↗
        </a>
        <a
          href={toolkit.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-rule-strong px-5 py-2.5 text-sm text-ink no-underline hover:border-ink"
        >
          Download PDF ↗
        </a>
      </div>

      <Section id="tools" eyebrow="Contents" title="Eight tools">
        <ol className="grid gap-x-10 border-t border-rule sm:grid-cols-2">
          {toolkit.tools.map((tool, i) => (
            <li key={tool.path} className="flex gap-4 border-b border-rule py-4">
              <span className="font-mono text-xs text-ink-faint pt-1.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <a
                href={`${toolkit.url}${tool.path}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-xl no-underline hover:underline"
              >
                {tool.name}
              </a>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="voices" eyebrow="Contributing voices" title="Built from interviews">
        <p className="-mt-4 mb-8 max-w-[62ch] text-lg leading-relaxed text-ink-muted">
          Each tool pairs the research literature with interviews with Columbia and Harvard
          academics and UK civic organization leaders.
        </p>
        <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {toolkit.contributors.map((c) => (
            <li key={c.name}>
              <p className="text-ink">{c.name}</p>
              <p className="text-sm leading-snug text-ink-muted">{c.role}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="context" eyebrow="Context" title="A Global Thought Scholars project">
        <p className="max-w-[62ch] text-lg leading-relaxed text-ink-muted">
          {toolkit.context} Mentored by {toolkit.mentor.name}, {toolkit.mentor.role}.
        </p>
      </Section>
    </div>
  );
}
