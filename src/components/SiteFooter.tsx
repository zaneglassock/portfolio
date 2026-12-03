import Link from "next/link";
import { navItems, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule print:hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-baseline justify-between gap-4 px-6 py-8 text-sm text-ink-muted sm:px-10">
        <p>
          {siteConfig.name} · Columbia University
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-ink-muted no-underline hover:text-ink">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
