/**
 * Biographical content for the home, research, media, and CV pages.
 *
 * Every entry here is a fact Zane has supplied. Keep it that way: add dates,
 * links, and new entries from the source of record, and never fill gaps with
 * plausible-sounding detail.
 */

export type Entry = {
  title: string;
  org?: string;
  /** Free-form period, e.g. "2024–present". Omit rather than guess. */
  period?: string;
  description?: string;
  href?: string;
};

export const education: readonly Entry[] = [
  {
    title: "Cognitive Science",
    org: "Columbia University",
    period: "Class of 2027",
  },
];

export const researchAffiliations: readonly Entry[] = [
  {
    title: "Trust Collaboratory",
    org: "Columbia University",
  },
  {
    title: "Public neuroscience translation",
    org: "Zuckerman Institute, Columbia University",
  },
  {
    title: "Undergraduate Committee on Global Thought",
    org: "Columbia University",
  },
];

export const civicWork: readonly Entry[] = [
  {
    title: "American Dialogues",
    org: "Co-founder",
    description: "Community dialogue program. Featured in The Wall Street Journal.",
  },
  {
    title: "Listening Tables",
    description: "Community dialogue program.",
  },
];

export const press: readonly Entry[] = [
  {
    title: "Feature on American Dialogues",
    org: "The Wall Street Journal",
  },
];

export const writing: readonly Entry[] = [
  {
    title: "Crossing the Conversational No Man's Land",
    org: "Digital toolkit",
    description:
      "Eight empirically grounded tools for facilitating connection across difference, bringing academic literature into conversation with practitioners who design spaces for dialogue, reconciliation, and teamwork.",
    href: "/toolkit",
  },
];

export const toolkitContributors: readonly { name: string; role: string }[] = [
  { name: "Dr. Gil Eyal", role: "Professor of Sociology and Director of the Trust Collaboratory, Columbia University" },
  { name: "Dr. Cristian Capotescu", role: "Associate Director of the Trust Collaboratory, Columbia University" },
  { name: "Rev. Dr. Ian Rottenberg", role: "Dean of Religious Life and Director of the Earl Hall Center, Columbia University" },
  { name: "Dr. Joshua Greene", role: "Founder of Tangle and Professor of Psychology and Civil Discourse, Harvard University" },
  { name: "Canon Sarah Snyder", role: "Founder and Director of the Rose Castle Foundation" },
  { name: "Cole Whetstone", role: "Founder of the New York Philosophy Club" },
];

export const toolkitTools: readonly string[] = [
  "Foster good expectations",
  "Identify common goals, values, and experiences",
];

/** The research questions that organize the work. */
export const researchQuestions: readonly { title: string; body: string }[] = [
  {
    title: "Productive cognitive friction",
    body: "Fluent AI answers remove effort from reasoning. When does adding deliberate friction back in improve judgment rather than merely slowing it down?",
  },
  {
    title: "Epistemic humility",
    body: "What conditions help people hold a belief with confidence proportional to their evidence, and name what would change their minds?",
  },
  {
    title: "Human–AI sensemaking",
    body: "How should conversational systems behave when people use them to understand a disagreement, not just retrieve an answer?",
  },
  {
    title: "Agency in mediated dialogue",
    body: "As more conversation is shaped by algorithms and agents, how do we keep the work of understanding one another in human hands?",
  },
];
