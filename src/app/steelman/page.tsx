import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import { getProject } from "@/lib/site";

const project = getProject("steelman");

export const metadata: Metadata = {
  title: project.title,
  description: project.summary,
};

const plannedFeatures = [
  "Write a position, then reconstruct the strongest opposing case before you can reply.",
  "Model-assisted critique via a rate-limited /api/steelman route, with fallback responses.",
  "Pre-cached worked examples so the lab works without a live API call.",
] as const;

export default function SteelmanPage() {
  return <PlaceholderPage project={project} plannedFeatures={plannedFeatures} />;
}
