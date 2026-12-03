const notes: { title: string; body: string }[] = [
  {
    title: "The gate is the intervention",
    body: "In Friction-First mode the reconstruction is withheld until you have drafted the opposing case yourself. The point is not to test you; it is to make the model's version land as a comparison against your own effort rather than a replacement for it. Direct Compare exists for inspection, not as the intended experience.",
  },
  {
    title: "Structure over chat",
    body: "The engine returns a fixed schema (reconstruction, load-bearing assumptions, an assessment of your draft, and one revision question) enforced with structured outputs. There is no conversational thread to drift into agreement, and every field has a job in the reflective loop.",
  },
  {
    title: "Critique names two failure modes",
    body: "Drafts are assessed for strawmanning (weakening or misattributing the other side's motives) and concession-hedging (granting a softened version only to dismiss it). Both feel like fair-mindedness from the inside, which is why they are worth naming.",
  },
  {
    title: "Assumptions, not verdicts",
    body: "The engine never adjudicates who is right. It surfaces the values, causal premises, and priorities the opposing case depends on, which is usually where a disagreement can actually be examined.",
  },
  {
    title: "Ending on falsifiability",
    body: "Each run closes by asking what would change your original mind. Your answer stays in your browser; the question is there to keep your agency at the centre of the exchange, not the model's.",
  },
  {
    title: "Engineering constraints",
    body: "A Next.js route handler is the only code that touches the model API key. Requests are schema-validated (claims up to 600 characters, drafts up to 800), rate limited per visitor and globally per day, and capped at a small output budget. Nothing submitted is stored. Worked examples are pre-computed, so the full loop is inspectable with no live call.",
  },
];

export function DesignRationale() {
  return (
    <details className="group rounded-md border border-rule open:bg-surface/50">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm text-ink [&::-webkit-details-marker]:hidden">
        <span className="flex items-baseline gap-3">
          <span className="eyebrow">Note</span>
          <span>Architecture &amp; design rationale</span>
        </span>
        <span
          aria-hidden="true"
          className="font-mono text-ink-faint transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <dl className="grid gap-x-10 gap-y-6 border-t border-rule px-5 py-6 sm:grid-cols-2">
        {notes.map((note) => (
          <div key={note.title}>
            <dt className="font-serif text-lg">{note.title}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">{note.body}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
