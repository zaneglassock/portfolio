import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="border-b border-rule print:hidden">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-6 py-5 sm:px-10">
        <Link
          href="/"
          className="font-serif text-xl tracking-tight no-underline"
        >
          {siteConfig.name}
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
