"use client";

import { useEffect, useRef, useState } from "react";
import type {
  SteelmanErrorBody,
  SteelmanErrorReason,
  SteelmanMode,
  SteelmanResult,
  SteelmanSuccessBody,
} from "@/lib/steelman";
import { steelmanExamples, type SteelmanExample } from "@/lib/steelman-examples";
import { ClaimComposer } from "./ClaimComposer";
import { ErrorNotice } from "./ErrorNotice";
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
  | {
      kind: "error";
      message: string;
      fields: Record<string, string>;
      httpStatus?: number;
      code?: string;
      reason?: SteelmanErrorReason;
    };

function isErrorBody(value: unknown): value is SteelmanErrorBody {
  if (typeof value !== "object" || value === null || !("error" in value)) return false;
  const error = (value as { error: unknown }).error;
  return (
    typeof error === "object" &&
    error !== null &&
    typeof (error as { message?: unknown }).message === "string"
  );
}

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
        if (isErrorBody(data)) {
          setStatus({
            kind: "error",
            message: data.error.message,
            fields: data.error.fields ?? {},
            httpStatus: res.status,
            code: data.error.code,
            reason: data.error.reason,
          });
        } else {
          // Non-JSON failure, e.g. a hosting-platform timeout page.
          setStatus({
            kind: "error",
            message: "The server returned an unexpected response.",
            fields: {},
            httpStatus: res.status,
            reason: { detail: res.statusText || undefined },
          });
        }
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
        message: "Couldn't reach the server. Check your connection and try again.",
        fields: {},
        reason: {
          type: "network_error",
          detail: error instanceof Error ? error.message : undefined,
        },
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
              <ErrorNotice
                message={status.message}
                httpStatus={status.httpStatus}
                code={status.code}
                reason={status.reason}
              />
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
