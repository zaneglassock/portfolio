import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-baseline justify-between gap-4 px-6 py-8 text-sm text-ink-muted sm:px-10">
        <p>{siteConfig.name}</p>
        {/* TODO: add contact and GitHub links. */}
        <Link href="/toolkit" className="text-ink-muted">
          Crossing the Conversational No Man&apos;s Land
        </Link>
      </div>
    </footer>
  );
}
