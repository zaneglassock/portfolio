import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import { getProject } from "@/lib/site";

const project = getProject("framing");

export const metadata: Metadata = {
  title: project.title,
  description: project.summary,
};

const plannedFeatures = [
  "Enter a claim and compare how it reads under different epistemic frames.",
  "Side-by-side output from a rate-limited /api/framing route, with fallback responses.",
  "Pre-cached examples for common contested topics.",
] as const;

export default function FramingPage() {
  return <PlaceholderPage project={project} plannedFeatures={plannedFeatures} />;
}
