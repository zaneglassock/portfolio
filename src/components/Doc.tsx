import type { ReactNode } from "react";

/**
 * The few building blocks every page uses: a title with a short intro,
 * hairline-ruled sections, and entries.
 */

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="measure">
      <h1 className="text-4xl leading-tight sm:text-[2.75rem]">{title}</h1>
      {children ? <div className="mt-4 text-lg leading-relaxed text-ink-muted">{children}</div> : null}
    </header>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  const headingId = `${id ?? title.toLowerCase().replace(/\W+/g, "-")}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="mt-10 border-t border-ink pt-4">
      <h2 id={headingId} className="eyebrow !text-ink">
        {title}
      </h2>
      <div className="mt-1 divide-y divide-rule">{children}</div>
    </section>
  );
}

export function Item({
  id,
  title,
  meta,
  children,
  links,
}: {
  id?: string;
  title: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
  links?: ReactNode;
}) {
  return (
    <article id={id} className="measure scroll-mt-8 py-5">
      <h3 className="text-[1.4rem] leading-snug">{title}</h3>
      {meta ? <p className="mt-1 font-sans text-sm text-ink-faint">{meta}</p> : null}
      {children ? <div className="mt-2.5 space-y-3 text-[1.04rem] leading-relaxed">{children}</div> : null}
      {links ? <p className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1 font-sans text-sm">{links}</p> : null}
    </article>
  );
}

export function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
