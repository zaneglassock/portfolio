import type { Metadata } from "next";
import { HoldingHeader } from "@/components/HoldingHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Zane Glassock", template: "%s — Zane Glassock" },
  description: "New site coming soon.",
  robots: { index: false },
};

/**
 * The holding site while the new one is finished: the front page and two
 * interactives. Every other address redirects to the front page (next.config.ts).
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only font-sans focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-paper focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <HoldingHeader />
        <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-6 pt-6 pb-14 sm:pt-8 sm:pb-20">
          {children}
        </main>
      </body>
    </html>
  );
}
