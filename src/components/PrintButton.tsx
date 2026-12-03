"use client";

export function PrintButton({ label = "Print / save as PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-md border border-rule-strong px-3.5 py-1.5 text-sm text-ink-muted transition-colors hover:border-ink hover:text-ink print:hidden"
    >
      {label}
    </button>
  );
}
