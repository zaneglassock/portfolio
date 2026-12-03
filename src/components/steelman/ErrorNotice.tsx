import type { SteelmanErrorReason } from "@/lib/steelman";

type ErrorNoticeProps = {
  message: string;
  httpStatus?: number;
  code?: string;
  reason?: SteelmanErrorReason;
};

const SHOW_DIAGNOSTICS = process.env.NODE_ENV === "development";

/**
 * Failure readout. Production: a clean message plus HTTP status, error
 * category, and request ID (the server has already redacted upstream detail).
 * Development: also the raw upstream reason and error codes, for debugging.
 */
export function ErrorNotice({ message, httpStatus, code, reason }: ErrorNoticeProps) {
  const category = reason?.type ?? code;
  const tags = [
    httpStatus ? `HTTP ${httpStatus}` : null,
    category ?? null,
    reason?.stopReason ? `stop: ${reason.stopReason}` : null,
    ...(SHOW_DIAGNOSTICS
      ? [
          code && code !== category ? code : null,
          reason?.errorCode ?? null,
          reason?.upstreamStatus && reason.upstreamStatus !== httpStatus
            ? `upstream ${reason.upstreamStatus}`
            : null,
        ]
      : []),
  ].filter((tag): tag is string => Boolean(tag));

  return (
    <div role="alert" className="rounded-md border border-caution/30 bg-caution/5 px-4 py-3 text-sm">
      <p className="text-caution">{message}</p>
      {SHOW_DIAGNOSTICS && reason?.detail ? (
        <p className="mt-1.5 leading-relaxed text-ink-muted">
          <span className="text-ink-faint">Reason (dev only): </span>
          {reason.detail}
        </p>
      ) : null}
      {tags.length > 0 || reason?.requestId ? (
        <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.7rem] text-ink-faint">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
          {reason?.requestId ? <span>req {reason.requestId}</span> : null}
        </p>
      ) : null}
    </div>
  );
}
