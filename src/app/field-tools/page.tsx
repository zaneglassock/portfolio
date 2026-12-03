import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import { getProject } from "@/lib/site";

const project = getProject("field-tools");

export const metadata: Metadata = {
  title: project.title,
  description: project.summary,
};

const plannedFeatures = [
  "Case study: PythonAnywhere-hosted dialogue tools and what deployment taught us.",
  "Case study: the qualitative synthesis pipeline, from notes to themes.",
  "Program context: American Dialogues and Listening Tables.",
] as const;

export default function FieldToolsPage() {
  return <PlaceholderPage project={project} plannedFeatures={plannedFeatures} />;
}
