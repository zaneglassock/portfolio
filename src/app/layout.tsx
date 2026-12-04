import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zane Glassock",
  description: "New site coming soon.",
  robots: { index: false },
};

/** A holding page while the new site is finished. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#fff", color: "#111", fontFamily: '"Times New Roman", Times, serif' }}>{children}</body>
    </html>
  );
}
