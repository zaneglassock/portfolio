import type { ReactNode } from "react";

/**
 * The project notes at the foot of an interactive's page, in the pattern of
 * the portfolio's project pages: facts, then short parts. The game stays on top.
 */
export function About({ facts, children }: { facts: readonly { label: string; value: ReactNode }[]; children: ReactNode }) {
  return (
    <section aria-label="About this project" className="mt-16 border-t border-ink pt-6">
      <p className="eyebrow">About this project</p>
      <dl className="measure mt-4 grid grid-cols-[6rem_1fr] gap-x-4 gap-y-1.5 border-b border-rule pb-4 font-sans text-sm">
        {facts.map((f) => (
          <div key={f.label} className="contents">
            <dt className="text-ink-faint">{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
      {children}
    </section>
  );
}

export const interactiveFacts = [
  { label: "Role", value: "Concept and design; assisted prototyping" },
  { label: "When", value: "2026" },
  { label: "With", value: "Independent" },
] as const;
