/**
 * Single source of truth for site identity, navigation, labs, and projects.
 * The header, landing page, and route metadata all render from here.
 */

export const siteConfig = {
  name: "Zane Glassock",
  url: "https://zaneglassock.com",
  description:
    "Sociotechnical research prototypes on dialogue, epistemic friction, and the design of conversational systems.",
} as const;

export type NavItem = {
  href: string;
  label: string;
};

export const navItems: readonly NavItem[] = [
  { href: "/steelman", label: "Steelman" },
  { href: "/framing", label: "Framing" },
  { href: "/pacing", label: "Pacing" },
  { href: "/field-tools", label: "Field tools" },
  { href: "/toolkit", label: "Toolkit" },
];

export type LabId = "ccc" | "cyborg-psychology" | "viral-communications";

export type Lab = {
  id: LabId;
  name: string;
  summary: string;
};

export const labs: readonly Lab[] = [
  {
    id: "ccc",
    name: "CCC",
    summary:
      "Placeholder: how this work extends listening infrastructure and facilitated dialogue at scale.",
  },
  {
    id: "cyborg-psychology",
    name: "Cyborg Psychology",
    summary:
      "Placeholder: how AI interlocutors can add productive friction to human reasoning rather than replace it.",
  },
  {
    id: "viral-communications",
    name: "Viral Communications",
    summary:
      "Placeholder: how message timing and framing shape what spreads, and what gets heard.",
  },
];

export const labById: Record<LabId, Lab> = Object.fromEntries(
  labs.map((lab) => [lab.id, lab]),
) as Record<LabId, Lab>;

export type ProjectSection = "prototype" | "field" | "toolkit";

export type ProjectStatus = "planned" | "in progress" | "live";

export type Project = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  section: ProjectSection;
  labs: readonly LabId[];
  status: ProjectStatus;
  highlights?: readonly string[];
};

export const projects: readonly Project[] = [
  {
    slug: "steelman",
    href: "/steelman",
    title: "Steelman Lab",
    summary:
      "A friction-first sensemaking tool: articulate the strongest version of a view you disagree with before responding.",
    section: "prototype",
    labs: ["cyborg-psychology", "ccc"],
    status: "planned",
  },
  {
    slug: "framing",
    href: "/framing",
    title: "Epistemic Framing Simulator",
    summary:
      "See how the same claim lands under different epistemic frames, and what each frame makes easier or harder to hear.",
    section: "prototype",
    labs: ["cyborg-psychology", "viral-communications"],
    status: "planned",
  },
  {
    slug: "pacing",
    href: "/pacing",
    title: "Agentic Message Pacing",
    summary:
      "An interactive model of how agent message timing affects attention, uptake, and conversational turn-taking.",
    section: "prototype",
    labs: ["viral-communications"],
    status: "planned",
  },
  {
    slug: "field-tools",
    href: "/field-tools",
    title: "Field Testbeds",
    summary:
      "Engineering case studies from tools built for and deployed in real community dialogue programs.",
    section: "field",
    labs: ["ccc"],
    status: "in progress",
    highlights: [
      "American Dialogues",
      "Listening Tables",
      "PythonAnywhere dialogue tools",
      "Qualitative synthesis pipeline",
    ],
  },
  {
    slug: "toolkit",
    href: "/toolkit",
    title: "Crossing the Conversational No Man's Land",
    summary:
      "A practical toolkit for conversations across deep difference: web edition and downloadable PDF.",
    section: "toolkit",
    labs: ["ccc"],
    status: "in progress",
  },
];

export function projectsBySection(section: ProjectSection): Project[] {
  return projects.filter((project) => project.section === section);
}

export function getProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    throw new Error(`Unknown project slug: ${slug}`);
  }
  return project;
}
