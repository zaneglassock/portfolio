"use client";

import type { SteelmanMode } from "@/lib/steelman";

const options: { value: SteelmanMode; label: string; hint: string }[] = [
  {
    value: "friction",
    label: "Friction-First",
    hint: "Recommended. Draft the opposing case yourself before the engine shows its version.",
  },
  {
    value: "direct",
    label: "Direct Compare",
    hint: "Skip the gate and inspect the reconstruction immediately.",
  },
];

type ModeSwitchProps = {
  mode: SteelmanMode;
  onChange: (mode: SteelmanMode) => void;
};

export function ModeSwitch({ mode, onChange }: ModeSwitchProps) {
  const active = options.find((o) => o.value === mode) ?? options[0];

  return (
    <fieldset>
      <legend className="eyebrow">Mode</legend>
      <div
        role="radiogroup"
        aria-label="Lab mode"
        className="mt-3 inline-flex rounded-md border border-rule-strong bg-surface p-1"
      >
        {options.map((option) => {
          const selected = option.value === mode;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.value)}
              className={`rounded-[5px] px-4 py-2 text-sm transition-colors ${
                selected
                  ? "bg-paper text-ink shadow-[0_0_0_1px_var(--color-rule-strong)]"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {option.label}
              {option.value === "friction" ? (
                <span className="ml-2 font-mono text-[0.65rem] tracking-wide text-ink-faint uppercase">
                  Recommended
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-ink-muted">{active.hint}</p>
    </fieldset>
  );
}
