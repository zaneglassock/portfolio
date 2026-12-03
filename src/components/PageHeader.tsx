import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  aside?: ReactNode;
};

export function PageHeader({ eyebrow, title, lede, aside }: PageHeaderProps) {
  return (
    <header className="max-w-4xl">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="eyebrow">{eyebrow}</p>
        {aside}
      </div>
      <h1 className="mt-4 text-4xl leading-[1.15] sm:text-5xl">{title}</h1>
      {lede ? (
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-muted">{lede}</p>
      ) : null}
    </header>
  );
}
