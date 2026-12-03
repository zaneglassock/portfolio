"use client";

import type { SteelmanExample } from "@/lib/steelman-examples";

type ExamplePillsProps = {
  examples: readonly SteelmanExample[];
  activeId: string | null;
  onSelect: (example: SteelmanExample) => void;
  onClear: () => void;
};

export function ExamplePills({ examples, activeId, onSelect, onClear }: ExamplePillsProps) {
  return (
    <div>
      <p className="eyebrow">Worked examples · no live call</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {examples.map((example) => {
          const selected = example.id === activeId;
          return (
            <li key={example.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect(example)}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                  selected
                    ? "border-ink bg-ink text-paper"
                    : "border-rule-strong text-ink-muted hover:border-ink hover:text-ink"
                }`}
              >
                {example.label}
              </button>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            aria-pressed={activeId === null}
            onClick={onClear}
            className={`rounded-full border border-dashed px-3.5 py-1.5 text-sm transition-colors ${
              activeId === null
                ? "border-ink text-ink"
                : "border-rule-strong text-ink-muted hover:border-ink hover:text-ink"
            }`}
          >
            Test your own claim
          </button>
        </li>
      </ul>
    </div>
  );
}
