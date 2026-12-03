import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import { getProject } from "@/lib/site";

const project = getProject("pacing");

export const metadata: Metadata = {
  title: project.title,
  description: project.summary,
};

const plannedFeatures = [
  "A client-side interactive simulation of agent message pacing.",
  "Adjustable timing, burstiness, and turn-taking parameters with live visual output.",
  "Model logic ported into shared simulation code in src/lib.",
] as const;

export default function PacingPage() {
  return <PlaceholderPage project={project} plannedFeatures={plannedFeatures} />;
}
