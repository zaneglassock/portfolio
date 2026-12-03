"use client";

import { useId, useState, type ReactNode } from "react";
import type { AttemptAssessment, CoreAssumption, SteelmanMode, SteelmanResult } from "@/lib/steelman";

type SteelmanReportProps = {
  mode: SteelmanMode;
  source: "example" | "live";
  claim: string;
  attempt: string | null;
  result: SteelmanResult;
};

/**
 * Typographic readout of one loop. Visual grammar:
 * - the user's own text sits in dashed "draft" frames (provisional),
 * - the reconstruction is set in serif on a solid surface (the artifact),
 * - assumptions are numbered index cards,
 * - the friction prompt is the only element with an accent rule (the task).
 */
export function SteelmanReport({ mode, source, claim, attempt, result }: SteelmanReportProps) {
  const showAttempt = mode === "friction";

  return (
    <article aria-label="Steelman readout" className="space-y-12">
      <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-4">
        <p className="eyebrow">Readout</p>
        <p className="font-mono text-[0.7rem] tracking-wide text-ink-faint uppercase">
          {source === "example" ? "Pre-computed worked example" : "Live reconstruction"}
        </p>
      </header>

      <Block step="A" label="Original claim">
        <blockquote className="max-w-[70ch] border-l border-rule-strong pl-5 text-lg leading-relaxed text-ink">
          {claim}
        </blockquote>
      </Block>

      <div className={showAttempt ? "grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : ""}>
        {showAttempt ? (
          <Block step="B" label="Your draft steelman">
            {attempt ? (
              <div className="rounded-md border border-dashed border-rule-strong px-5 py-4 text-[0.95rem] leading-relaxed text-ink-muted">
                {attempt}
              </div>
            ) : (
              <p className="text-sm text-ink-faint">
                No draft was submitted for this run. Switch to Friction-First and write one to
                get a critique.
              </p>
            )}
            {result.attemptAssessment ? <Assessment assessment={result.attemptAssessment} /> : null}
          </Block>
        ) : null}

        <Block step={showAttempt ? "C" : "B"} label="Reconstructed opposing case">
          <div className="rounded-md border border-rule bg-surface px-6 py-6 sm:px-8 sm:py-7">
            <div className="prose-editorial font-serif text-[1.15rem] leading-[1.7] text-ink">
              {result.steelman.split(/\n{2,}/).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Block>
      </div>

      <Block step={showAttempt ? "D" : "C"} label="Load-bearing assumptions">
        <p className="-mt-1 mb-5 max-w-[60ch] text-sm text-ink-muted">
          What the opposing case needs to be true. Disagreement worth having usually lives here,
          not in the conclusions.
        </p>
        <ol className="grid gap-4 md:grid-cols-3">
          {result.coreAssumptions.map((assumption, i) => (
            <AssumptionCard key={i} index={i + 1} assumption={assumption} />
          ))}
        </ol>
      </Block>

      <FrictionPrompt step={showAttempt ? "E" : "D"} question={result.frictionQuestion} />
    </article>
  );
}

function Block({
  step,
  label,
  children,
}: {
  step: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-4 flex items-baseline gap-3 font-sans text-sm text-ink">
        <span className="font-mono text-xs text-ink-faint">{step}</span>
        <span className="tracking-tight">{label}</span>
      </h3>
      {children}
    </section>
  );
}

function Assessment({ assessment }: { assessment: AttemptAssessment }) {
  return (
    <div className="mt-6 space-y-5">
      <p className="text-[0.95rem] leading-relaxed text-ink">{assessment.summary}</p>
      <dl className="space-y-5 text-sm leading-relaxed">
        <AssessmentList term="Held up" items={assessment.captured} marker="+" />
        <AssessmentList
          term="Slipped (strawman or concession-hedge)"
          items={assessment.slipped}
          marker="−"
          tone="caution"
        />
      </dl>
    </div>
  );
}

function AssessmentList({
  term,
  items,
  marker,
  tone,
}: {
  term: string;
  items: string[];
  marker: string;
  tone?: "caution";
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <dt className="eyebrow">{term}</dt>
      <dd className="mt-2">
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={i} className="flex gap-3 text-ink-muted">
              <span
                aria-hidden="true"
                className={`font-mono ${tone === "caution" ? "text-caution" : "text-accent"}`}
              >
                {marker}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}

function AssumptionCard({ index, assumption }: { index: number; assumption: CoreAssumption }) {
  return (
    <li className="flex flex-col rounded-md border border-rule bg-paper p-5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-serif text-2xl text-ink-faint">{index}</span>
        <span className="font-mono text-[0.65rem] tracking-[0.12em] text-ink-faint uppercase">
          {assumption.kind}
        </span>
      </div>
      <p className="mt-3 leading-relaxed text-ink">{assumption.statement}</p>
    </li>
  );
}

function FrictionPrompt({ step, question }: { step: string; question: string }) {
  const [note, setNote] = useState("");
  const noteId = useId();

  return (
    <section className="border-l-2 border-accent pl-6 sm:pl-8">
      <h3 className="flex items-baseline gap-3 font-sans text-sm text-ink">
        <span className="font-mono text-xs text-ink-faint">{step}</span>
        <span>Revision condition</span>
      </h3>
      <p className="mt-4 max-w-[60ch] font-serif text-2xl leading-snug text-ink sm:text-[1.7rem]">
        {question}
      </p>
      <label htmlFor={noteId} className="mt-6 block text-sm text-ink-muted">
        Name the condition, in your own words. This stays in your browser.
      </label>
      <textarea
        id={noteId}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        placeholder="I would revise my claim if…"
        className="mt-2 block w-full max-w-2xl resize-y rounded-md border border-rule-strong bg-paper px-4 py-3 leading-relaxed placeholder:text-ink-faint focus:border-ink focus:outline-none"
      />
    </section>
  );
}
