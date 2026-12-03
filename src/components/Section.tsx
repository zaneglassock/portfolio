import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
};

export function Section({ id, eyebrow, title, lede, children }: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-t border-rule pt-10"
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={headingId} className="mt-3 text-3xl sm:text-4xl">
        {title}
      </h2>
      {lede ? (
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-muted">
          {lede}
        </p>
      ) : null}
      {children ? <div className="mt-10">{children}</div> : null}
    </section>
  );
}
