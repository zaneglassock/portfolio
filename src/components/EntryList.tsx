import Link from "next/link";
import type { Entry } from "@/lib/profile";

function EntryTitle({ entry }: { entry: Entry }) {
  if (!entry.href) return <>{entry.title}</>;
  if (entry.href.startsWith("/")) return <Link href={entry.href}>{entry.title}</Link>;
  return (
    <a href={entry.href} target="_blank" rel="noopener noreferrer">
      {entry.title}
    </a>
  );
}

/**
 * Ruled list of CV-style entries. Title + org on the left, period and
 * location on the right, optional description and bullets beneath.
 */
export function EntryList({
  entries,
  orgStyle = "inline",
}: {
  entries: readonly Entry[];
  /** "inline": "Title, org". "below": org on its own line (roles). */
  orgStyle?: "inline" | "below";
}) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {entries.map((entry) => (
        <li
          key={`${entry.title}-${entry.org ?? ""}-${entry.period ?? ""}`}
          className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:gap-x-6 print:break-inside-avoid print:py-2"
        >
          <div>
            <p className={orgStyle === "below" ? "font-medium text-ink" : "text-ink"}>
              <EntryTitle entry={entry} />
              {entry.org && orgStyle === "inline" ? (
                <span className="text-ink-muted">, {entry.org}</span>
              ) : null}
            </p>
            {entry.org && orgStyle === "below" ? (
              <p className="text-ink-muted italic">{entry.org}</p>
            ) : null}
          </div>
          {entry.period || entry.location ? (
            <p className="font-mono text-xs text-ink-faint sm:pt-1 sm:text-right">
              {entry.period}
              {entry.location ? (
                <span className="block sm:mt-0.5">{entry.location}</span>
              ) : null}
            </p>
          ) : null}
          {entry.description ? (
            <p className="max-w-[68ch] text-sm leading-relaxed text-ink-muted sm:col-span-2">
              {entry.description}
            </p>
          ) : null}
          {entry.bullets ? (
            <ul className="mt-1 space-y-1.5 text-sm leading-relaxed text-ink-muted sm:col-span-2">
              {entry.bullets.map((b) => (
                <li key={b} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-ink-faint">
                    —
                  </span>
                  <span className="max-w-[72ch]">{b}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
