"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** The name, linking home, above each interactive. The front page has none. */
export function HoldingHeader() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <header className="border-b border-rule">
      <div className="mx-auto w-full max-w-3xl px-6 py-5">
        <Link href="/" className="font-display text-lg whitespace-nowrap text-ink no-underline visited:text-ink">
          Zane Glassock
        </Link>
      </div>
    </header>
  );
}
