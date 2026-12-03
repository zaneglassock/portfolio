import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import { getProject } from "@/lib/site";

const project = getProject("toolkit");

export const metadata: Metadata = {
  title: project.title,
  description: project.summary,
};

const plannedFeatures = [
  "A cleaned, readable web edition of Crossing the Conversational No Man's Land.",
  "A downloadable PDF of the full toolkit.",
  "Section anchors for linking directly to individual practices.",
] as const;

export default function ToolkitPage() {
  return <PlaceholderPage project={project} plannedFeatures={plannedFeatures} />;
}
