"use client";

import { useId, type FormEvent } from "react";
import { STEELMAN_LIMITS, type SteelmanMode } from "@/lib/steelman";

type ClaimComposerProps = {
  mode: SteelmanMode;
  claim: string;
  attempt: string;
  loading: boolean;
  fieldErrors: Record<string, string>;
  onClaimChange: (value: string) => void;
  onAttemptChange: (value: string) => void;
  onSubmit: () => void;
};

export function ClaimComposer({
  mode,
  claim,
  attempt,
  loading,
  fieldErrors,
  onClaimChange,
  onAttemptChange,
  onSubmit,
}: ClaimComposerProps) {
  const claimId = useId();
  const attemptId = useId();

  const claimReady = claim.trim().length >= STEELMAN_LIMITS.claimMin;
  const attemptReady = attempt.trim().length >= STEELMAN_LIMITS.attemptMin;
  const canSubmit = !loading && claimReady && (mode === "direct" || attemptReady);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canSubmit) onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      <Field
        id={claimId}
        step="01"
        label="Your claim"
        help="A position you actually hold on a contested question. Be specific enough that someone could disagree with it."
        value={claim}
        max={STEELMAN_LIMITS.claimMax}
        rows={3}
        error={fieldErrors.claim}
        placeholder="e.g. Cities should ban cars from their historic centers, because…"
        onChange={onClaimChange}
        disabled={loading}
      />

      {mode === "friction" ? (
        <div className={claimReady ? "" : "opacity-50"}>
          <Field
            id={attemptId}
            step="02"
            label="Your steelman of the other side"
            help="Before the engine shows its version: write the strongest case against your claim, in the terms its most thoughtful advocate would use. No rebuttals."
            value={attempt}
            max={STEELMAN_LIMITS.attemptMax}
            rows={5}
            error={fieldErrors.userAttempt}
            placeholder={
              claimReady
                ? "The best argument against my position is…"
                : "State your claim first."
            }
            onChange={onAttemptChange}
            disabled={loading || !claimReady}
            minHint={
              attemptReady
                ? undefined
                : `${STEELMAN_LIMITS.attemptMin - attempt.trim().length} more characters to unlock`
            }
          />
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={!canSubmit}
          className="rounded-md bg-ink px-5 py-2.5 text-sm text-paper transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
        >
          {loading
            ? "Reconstructing…"
            : mode === "friction"
              ? "Submit draft & reveal reconstruction"
              : "Reconstruct the opposing case"}
        </button>
        <p className="text-xs text-ink-faint">
          Live runs are rate limited. Nothing you write is stored.
        </p>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  step: string;
  label: string;
  help: string;
  value: string;
  max: number;
  rows: number;
  placeholder: string;
  disabled: boolean;
  error?: string;
  minHint?: string;
  onChange: (value: string) => void;
};

function Field({
  id,
  step,
  label,
  help,
  value,
  max,
  rows,
  placeholder,
  disabled,
  error,
  minHint,
  onChange,
}: FieldProps) {
  const helpId = `${id}-help`;
  const errorId = `${id}-error`;
  const over = value.length > max;

  return (
    <div>
      <label htmlFor={id} className="flex items-baseline gap-3">
        <span className="font-mono text-xs text-ink-faint">{step}</span>
        <span className="font-serif text-xl">{label}</span>
      </label>
      <p id={helpId} className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-ink-muted">
        {help}
      </p>
      <textarea
        id={id}
        value={value}
        rows={rows}
        maxLength={max}
        placeholder={placeholder}
        disabled={disabled}
        aria-describedby={error ? `${helpId} ${errorId}` : helpId}
        aria-invalid={error ? true : undefined}
        onChange={(e) => onChange(e.target.value)}
        className="mt-3 block w-full resize-y rounded-md border border-rule-strong bg-paper px-4 py-3 leading-relaxed text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none disabled:cursor-not-allowed"
      />
      <div className="mt-1.5 flex justify-between gap-4 font-mono text-[0.7rem] text-ink-faint">
        <span>
          {error ? (
            <span id={errorId} className="text-caution">
              {error}
            </span>
          ) : (
            minHint
          )}
        </span>
        <span className={over ? "text-caution" : undefined}>
          {value.length}/{max}
        </span>
      </div>
    </div>
  );
}
