import Link from "next/link";
import type { Entry } from "@/lib/profile";

/** A ruled, two-column list of CV-style entries: title + org left, period right. */
export function EntryList({ entries }: { entries: readonly Entry[] }) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {entries.map((entry) => (
        <li
          key={`${entry.title}-${entry.org ?? ""}`}
          className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:gap-6 print:break-inside-avoid print:py-2.5"
        >
          <div>
            <p className="text-ink">
              {entry.href ? <Link href={entry.href}>{entry.title}</Link> : entry.title}
              {entry.org ? <span className="text-ink-muted">, {entry.org}</span> : null}
            </p>
            {entry.description ? (
              <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-ink-muted">
                {entry.description}
              </p>
            ) : null}
          </div>
          {entry.period ? (
            <p className="font-mono text-xs text-ink-faint sm:pt-1 sm:text-right">{entry.period}</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
