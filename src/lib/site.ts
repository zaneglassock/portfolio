/**
 * Single source of truth for site identity, navigation, and projects.
 * Biographical content (roles, press, writing) lives in `profile.ts`.
 */

export const siteConfig = {
  name: "Zane Glassock",
  url: "https://zaneglassock.com",
  description:
    "Zane Glassock studies how informational environments and conversational technologies shape human judgment, epistemic humility, and civic discourse.",
} as const;

export type NavItem = {
  href: string;
  label: string;
  /** Extra path prefixes that should mark this item as active. */
  match?: readonly string[];
};

export const navItems: readonly NavItem[] = [
  {
    href: "/projects",
    label: "Projects",
    match: ["/steelman", "/framing", "/pacing", "/field-tools"],
  },
  { href: "/research", label: "Research", match: ["/toolkit"] },
  { href: "/media", label: "Media" },
  { href: "/cv", label: "CV" },
];

export function isNavItemActive(item: NavItem, pathname: string): boolean {
  return [item.href, ...(item.match ?? [])].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export type ProjectSection = "artifact" | "field" | "writing";

export type ProjectStatus = "live" | "in development" | "case study";

export type Project = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  section: ProjectSection;
  status: ProjectStatus;
  /** The empirical question the artifact is built to probe. */
  question?: string;
  highlights?: readonly string[];
};

export const projects: readonly Project[] = [
  {
    slug: "steelman",
    href: "/steelman",
    title: "Steelman Lab",
    summary:
      "A friction-first sensemaking instrument: draft the strongest case against your own claim before an AI shows you its version, then name what would change your mind.",
    section: "artifact",
    status: "live",
    question:
      "Does withholding a fluent AI reconstruction until people attempt their own build perspective-taking, rather than outsourcing it?",
  },
  {
    slug: "framing",
    href: "/framing",
    title: "Epistemic Framing Simulator",
    summary:
      "The same claim rendered under different epistemic frames, to see what each frame makes easier or harder to hear.",
    section: "artifact",
    status: "in development",
    question:
      "How much of a claim's persuasive force comes from its framing of certainty rather than its content?",
  },
  {
    slug: "pacing",
    href: "/pacing",
    title: "Agentic Message Pacing",
    summary:
      "An interactive model of how the timing of an AI agent's messages shapes attention, uptake, and conversational turn-taking.",
    section: "artifact",
    status: "in development",
    question:
      "When an agent slows down, does the human on the other side think more, or simply disengage?",
  },
  {
    slug: "field-tools",
    href: "/field-tools",
    title: "Dialogue Facilitation Tools",
    summary:
      "Lightweight web tools and a qualitative synthesis pipeline built for live dialogue programs, written up as engineering case studies.",
    section: "field",
    status: "case study",
    highlights: [
      "PythonAnywhere-hosted facilitation tools",
      "Qualitative synthesis pipeline",
      "Built alongside Listening Tables and American Dialogues",
    ],
  },
  {
    slug: "toolkit",
    href: "/toolkit",
    title: "Crossing the Conversational No Man's Land",
    summary:
      "A digital toolkit for facilitating constructive interactions: eight empirically grounded tools for building connection across difference.",
    section: "writing",
    status: "in development",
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
