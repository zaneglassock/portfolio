"use client";

import { useEffect, useRef, useState } from "react";
import type {
  SteelmanErrorBody,
  SteelmanMode,
  SteelmanResult,
  SteelmanSuccessBody,
} from "@/lib/steelman";
import { steelmanExamples, type SteelmanExample } from "@/lib/steelman-examples";
import { ClaimComposer } from "./ClaimComposer";
import { ExamplePills } from "./ExamplePills";
import { ModeSwitch } from "./ModeSwitch";
import { SteelmanReport } from "./SteelmanReport";

type LiveRun = {
  id: number;
  claim: string;
  attempt: string | null;
  result: SteelmanResult;
};

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string; fields: Record<string, string> };

export function SteelmanLab() {
  const [mode, setMode] = useState<SteelmanMode>("friction");
  const [example, setExample] = useState<SteelmanExample | null>(steelmanExamples[0]);

  // Own-claim drafts persist while browsing examples.
  const [claim, setClaim] = useState("");
  const [attempt, setAttempt] = useState("");
  const [liveRun, setLiveRun] = useState<LiveRun | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const abortRef = useRef<AbortController | null>(null);
  const readoutRef = useRef<HTMLDivElement>(null);
  const runCounter = useRef(0);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function runLive() {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setStatus({ kind: "loading" });

    const submittedAttempt = mode === "friction" ? attempt.trim() : null;

    try {
      const res = await fetch("/api/steelman", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          claim: claim.trim(),
          mode,
          ...(submittedAttempt ? { userAttempt: submittedAttempt } : {}),
        }),
        signal: controller.signal,
      });

      const data: unknown = await res.json().catch(() => null);

      if (!res.ok) {
        const body = data as SteelmanErrorBody | null;
        setStatus({
          kind: "error",
          message: body?.error?.message ?? `Request failed (${res.status}).`,
          fields: body?.error?.fields ?? {},
        });
        return;
      }

      const body = data as SteelmanSuccessBody;
      runCounter.current += 1;
      setLiveRun({
        id: runCounter.current,
        claim: claim.trim(),
        attempt: submittedAttempt,
        result: body.result,
      });
      setStatus({ kind: "idle" });
      requestAnimationFrame(() =>
        readoutRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus({
        kind: "error",
        message: "Couldn't reach the engine. Check your connection and try again.",
        fields: {},
      });
    }
  }

  const fieldErrors = status.kind === "error" ? status.fields : {};

  const readout = example
    ? {
        key: `example-${example.id}`,
        source: "example" as const,
        claim: example.claim,
        attempt: example.sampleAttempt,
        result: example.result,
      }
    : liveRun
      ? {
          key: `live-${liveRun.id}`,
          source: "live" as const,
          claim: liveRun.claim,
          attempt: liveRun.attempt,
          result: liveRun.result,
        }
      : null;

  return (
    <div className="space-y-12">
      <div className="grid gap-8 rounded-md border border-rule bg-surface/60 p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:gap-14">
        <ModeSwitch mode={mode} onChange={setMode} />
        <ExamplePills
          examples={steelmanExamples}
          activeId={example?.id ?? null}
          onSelect={setExample}
          onClear={() => setExample(null)}
        />
      </div>

      {example === null ? (
        <section aria-labelledby="compose-heading" className="max-w-3xl">
          <h2 id="compose-heading" className="sr-only">
            Test your own claim
          </h2>
          <ClaimComposer
            mode={mode}
            claim={claim}
            attempt={attempt}
            loading={status.kind === "loading"}
            fieldErrors={fieldErrors}
            onClaimChange={setClaim}
            onAttemptChange={setAttempt}
            onSubmit={runLive}
          />
          <div aria-live="polite" className="mt-6">
            {status.kind === "error" ? (
              <p className="rounded-md border border-caution/30 bg-caution/5 px-4 py-3 text-sm text-caution">
                {status.message}
              </p>
            ) : null}
          </div>
        </section>
      ) : (
        <p className="max-w-[65ch] text-sm leading-relaxed text-ink-muted">
          <span className="text-ink">{example.theme}.</span>{" "}
          {mode === "friction"
            ? "This worked example includes a realistic first-draft steelman and the engine's critique of it, so you can see the full loop. Choose “Test your own claim” to run it yourself."
            : "Direct Compare hides the draft and critique. Switch to Friction-First to see how a first attempt was assessed."}
        </p>
      )}

      <div ref={readoutRef} aria-live="polite" className="scroll-mt-8">
        {status.kind === "loading" && example === null ? (
          <p className="eyebrow animate-pulse">Reconstructing the opposing case…</p>
        ) : readout ? (
          <SteelmanReport
            key={readout.key}
            mode={mode}
            source={readout.source}
            claim={readout.claim}
            attempt={readout.attempt}
            result={readout.result}
          />
        ) : (
          <p className="border-t border-rule pt-6 text-sm text-ink-faint">
            The readout appears here after you submit.
          </p>
        )}
      </div>
    </div>
  );
}
