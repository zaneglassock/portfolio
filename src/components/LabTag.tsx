import { labById, type LabId } from "@/lib/site";

export function LabTag({ lab }: { lab: LabId }) {
  return (
    <span className="inline-flex items-center rounded-full border border-rule-strong px-2.5 py-0.5 font-mono text-[0.7rem] tracking-wide text-ink-muted">
      {labById[lab].name}
    </span>
  );
}
