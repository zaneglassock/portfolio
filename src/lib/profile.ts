/**
 * Biographical content for the home, research, media, CV, and toolkit pages.
 *
 * Source of record: Zane's full CV (Glassock_Zane_CV_Nov26.pdf; role titles
 * from the newer one-page CV where they differ), the published toolkit at
 * discourse-forge-guide.lovable.app, and details Zane supplied directly.
 * Never fill gaps with plausible-sounding detail. Phone number and home
 * address are deliberately not published.
 */

export const contact = {
  email: "zeg2106@columbia.edu",
  linkedin: "https://www.linkedin.com/in/zaneglassock",
} as const;

export type Entry = {
  title: string;
  org?: string;
  /** Free-form period, e.g. "May 2026 – Present". */
  period?: string;
  location?: string;
  description?: string;
  bullets?: readonly string[];
  href?: string;
};

export const education = {
  school: "Columbia University, Columbia College",
  location: "New York, NY",
  degree: "B.A. in Cognitive Science; Special Program in Business Management",
  gpa: "4.02",
  period: "Expected May 2027",
  interests:
    "Trust, polarization, democracy, social dynamics, social cognition, human–technology interactions",
} as const;

export const awards: readonly Entry[] = [
  {
    title: "Marshall Scholarship Finalist",
    period: "2026",
    description: "Marshall Aid Commemoration Commission (MACC).",
  },
  {
    title: "Global Thought Scholarship",
    period: "2026",
    description:
      "Committee on Global Thought; awarded annually to 12 Columbia undergraduates to conduct independent summer research projects on global issues with CGT faculty.",
  },
  {
    title: "Rose Castle Religious Life Fellowship",
    period: "2026",
    description:
      "Columbia University; awarded to 17 Columbia students to represent interfaith dialogue and pluralism initiatives, with on-site programming in the United Kingdom in July 2026.",
  },
  {
    title: "Dean's List",
    period: "2023–2026",
    description: "Columbia College; received in all six semesters.",
  },
  {
    title: "Advisory Committee, Constructive Dialogue Asset Mapping and Implementation Initiative",
    period: "2026",
    description:
      "Columbia University; nominated in April 2026 to represent all Columbia undergraduates in projects with the Constructive Dialogue Institute.",
  },
];

export const experience: readonly Entry[] = [
  {
    title: "American Dialogues",
    org: "Co-founder, Director, Board Treasurer",
    location: "New York, NY",
    period: "May 2026 – Present",
    bullets: [
      "Co-founded a public dialogue forum in Manhattan parks and town squares, scaling attendance from ~5 to 25+ participants in two months and engaging 800+ New Yorkers in structured dialogue across 30+ events in 8+ locations.",
      "Incorporated as a 501(c)(3) organization in New York State and extended pilot events to Philadelphia.",
      "Featured and quoted four times in The Wall Street Journal (August 2026) as a model for civic reconnection and dialogue.",
    ],
  },
  {
    title: "Columbia Summer Institute for Dialogue and Civic Practice, Columbia University",
    org: "Co-founder, Student Fellow",
    location: "New York, NY",
    period: "January 2026 – August 2026",
    bullets: [
      "Co-founded the Institute and facilitated 8 high school research projects, training students in qualitative interviewing and in vivo coding, and preparing final research portfolios and symposium presentations with them.",
      "Generated $20k+ in first-year revenue through partnerships with NYC schools and a 100+ source outreach database.",
    ],
  },
  {
    title: "Trust Collaboratory, Incite Institute of Columbia University",
    org: "Student Fellow, Research Assistant",
    location: "New York, NY",
    period: "December 2025 – Present",
    bullets: [
      "Designed and facilitated 20+ structured dialogue sessions with 1,000+ students, faculty, administrators, and Trustees.",
      "Conducted interdisciplinary research under Professor Gil Eyal at the Listening Tables on trust and relationship-building across difference, using qualitative observation, network analysis, and qualitative interviewing.",
      "Redesigned the organization's dialogue facilitation guide to integrate research on cognition and relationship-building.",
    ],
  },
  {
    title: "Committee on Global Thought, Columbia University",
    org: "Bartsch Fellow; Co-Chair, Undergraduate Committee on Global Thought",
    location: "New York, NY",
    period: "May 2025 – May 2026",
    bullets: [
      "Led 10 undergraduate research projects, growing committee membership by 150% and increasing project output from 1 in 2025 to 10 in 2026.",
      "Led “Global Thought Talks” research presentations for public audiences, and organized public events convening Columbia faculty and Columbia Obama Scholars for panel discussions.",
      "Presented independent research on constructive dialogue at the Undergraduate Global Thought Symposiums (2025, 2026).",
    ],
  },
  {
    title: "Mortimer B. Zuckerman Mind Brain Behavior Institute",
    org: "Program Intern",
    location: "New York, NY",
    period: "September 2024 – June 2026",
    bullets: [
      "Directed logistics and execution for 16+ neuroscience education events (300+ attendees, 40+ volunteers each).",
      "Developed a 900+ source outreach database across 150+ organizations, prioritizing under-resourced and low-income NYC public schools.",
      "Developed institute-wide resources and research-based workshops for researchers in public science communication.",
    ],
  },
  {
    title: "Olympic Tactical & Investigations",
    org: "Private Investigator",
    location: "Seattle, WA",
    period: "May 2025 – August 2025",
    bullets: [
      "Conducted 2 high-profile executive protections, 2 investigative surveillance details, and security operations for a high-risk global business conference in the Greater Seattle area as a licensed unarmed agent.",
      "Received professional training in conflict de-escalation, operational security, investigative analysis, and surveillance.",
    ],
  },
];

export const researchProjects: readonly Entry[] = [
  {
    title: "Crossing the Conversational No Man's Land",
    org: "Committee on Global Thought",
    period: "2026",
    description:
      "Published a digital toolkit for facilitating constructive interactions: an independent research project integrating relationship science, affective science, and cognitive processing, with interviews identifying 8 mechanisms for constructive interaction in physical dialogue environments.",
    href: "/toolkit",
  },
  {
    title: "Social Trust & Dialogue",
    org: "Incite Institute",
    period: "2026 – Present",
    description:
      "Qualitative research on rebuilding trust and constructive dialogue at Columbia's Listening Tables, using observational analysis and interviews to develop internal reports.",
  },
  {
    title: "Perceptions of Institutional Integrity",
    org: "Course final project, The Social World",
    period: "2026",
    description:
      "Correlational analysis of 131 Columbia undergraduates investigating how perceived resource access mediates impressions of institutional integrity.",
  },
];

export const presentations: readonly Entry[] = [
  {
    title: "Independent research on constructive dialogue",
    org: "Undergraduate Global Thought Symposium, Columbia University",
    period: "2025, 2026",
  },
  {
    title: "“Global Thought Talks” public research presentation series",
    org: "Committee on Global Thought, Columbia University",
    period: "2025–2026",
    description: "Designed and led the series for public audiences.",
  },
];

export const communityService: readonly Entry[] = [
  {
    title: "Clallam County Search & Rescue",
    org: "Volunteer Rescuer",
    location: "Clallam County, WA",
    period: "May 2025 – August 2025",
    bullets: [
      "Led teams of 2–4 on all 3 missions, extracting an elderly hiker from a landslide and locating 2 lost dementia patients.",
      "Completed 60+ hours of emergency response training, including rappelling, first aid, and wilderness navigation.",
      "Researched thrown-item search-radius probabilities for the Port Angeles Police Department.",
    ],
  },
  {
    title: "Clallam Resilience Project",
    org: "Volunteer",
    location: "Clallam County, WA",
    period: "May 2024 – August 2024",
    bullets: [
      "Developed trauma-informed curricula for local elementary and middle schools and established “Handle with Care” policies with the Port Angeles School District and local first responder services.",
    ],
  },
  {
    title: "Housing Equity Project, Columbia Community Impact",
    org: "Student Volunteer",
    location: "New York, NY",
    period: "September 2023 – May 2024",
    bullets: [
      "Led student teams of 4 on multi-mile distribution walks (20+ distributions, 60+ lbs. of supplies weekly, 100+ hours), coordinating food recoveries for local pantries; naloxone certified and CPR/First Aid re-certified.",
    ],
  },
  {
    title: "Port Angeles Food Bank",
    org: "Volunteer",
    location: "Port Angeles, WA",
    period: "June 2022 – August 2025",
    bullets: [
      "Served 300+ hours over three years as a visitor coordinator, distribution team member, and pantry volunteer, building supply boxes for 150+ cars weekly.",
    ],
  },
  {
    title: "North Pacific Coast Marine Resources Committee",
    org: "Volunteer",
    location: "Port Angeles, WA",
    period: "June 2022 – August 2024",
    bullets: [
      "Led beach clean-ups along the Strait of Juan de Fuca, removing 300+ lbs. of debris and sorting it for Washington State data.",
    ],
  },
];

export const campusEngagement: readonly Entry[] = [
  {
    title: "New York Philosophy Club",
    org: "Volunteer Organizer, Member",
    location: "New York, NY",
    period: "September 2024 – Present",
    bullets: [
      "Built an organizational partnership with the Trust Collaboratory, designing events for 150+ attendees across 4 locations.",
    ],
  },
  {
    title: "Alexander Hamilton Society, Columbia University",
    org: "Member",
    location: "New York, NY",
    period: "September 2024 – May 2026",
    bullets: [
      "Weekly discussions with 15–20 Columbia undergraduates on international relations and foreign policy.",
    ],
  },
  {
    title: "American Mensa",
    org: "Member",
    location: "New York, NY",
    period: "June 2024 – July 2025",
    bullets: [
      "Earned test-based membership and organized events connecting college students across the East Coast.",
    ],
  },
  {
    title: "Creative Writing Café",
    org: "Member",
    location: "New York, NY",
    period: "September 2023 – May 2025",
    bullets: [
      "Monthly writing sessions with local writers, including free-writes, feedback rounds, and poetry.",
    ],
  },
];

export const skills: readonly string[] = [
  "Python prototyping",
  "Qualtrics survey design",
  "Semi-structured interviewing",
  "Thematic coding",
  "Qualitative synthesis",
];

/** Short-form affiliations for the research page and homepage. */
export const researchAffiliations: readonly Entry[] = [
  {
    title: "Trust Collaboratory",
    org: "Incite Institute, Columbia University",
    period: "December 2025 – Present",
    description:
      "Student Fellow and Research Assistant to Professor Gil Eyal, studying trust and relationship-building across difference with qualitative observation, network analysis, and interviewing.",
  },
  {
    title: "Listening Tables",
    org: "Columbia University",
    period: "2026 – Present",
    description: "Qualitative research on rebuilding trust and constructive dialogue (Incite Institute).",
  },
  {
    title: "Committee on Global Thought",
    org: "Columbia University",
    period: "May 2025 – May 2026",
    description:
      "Bartsch Fellow and Co-Chair of the Undergraduate Committee on Global Thought; Global Thought Scholar (2026).",
  },
  {
    title: "Mortimer B. Zuckerman Mind Brain Behavior Institute",
    org: "Columbia University",
    period: "September 2024 – June 2026",
    description: "Program Intern for public neuroscience education and science communication.",
  },
];

export const press: readonly Entry[] = [
  {
    title: "How One Man's Cure for Loneliness Started a Movement",
    org: "The Wall Street Journal",
    period: "August 4, 2026",
    description:
      "Feature on American Dialogues as a model for civic reconnection and dialogue; quoted four times.",
    href: "https://www.wsj.com/us-news/how-one-mans-cure-for-loneliness-started-a-movement-b4d386dd?st=wJKZMw",
  },
];

export const toolkit = {
  title: "Crossing the Conversational No Man's Land",
  subtitle: "A digital toolkit for facilitating constructive interactions",
  summary:
    "Eight empirically grounded tools for facilitating connection across difference, bringing academic literature into conversation with practitioners who design spaces for dialogue, reconciliation, and teamwork.",
  context: "A 2026 Global Thought Scholars project, completed with the Committee on Global Thought at Columbia University, Summer 2026.",
  mentor: { name: "Dr. Laura Neitzel", role: "Senior Fellow in Global Thought, Committee on Global Thought" },
  url: "https://discourse-forge-guide.lovable.app",
  pdf: "https://discourse-forge-guide.lovable.app/crossing-the-conversational-no-mans-land-toolkit.pdf",
  tools: [
    { name: "Foster Good Expectations", path: "/tools/foster-expectations" },
    { name: "Identify Common Goals, Values, and Experiences", path: "/tools/shared-goals-values-experiences" },
    { name: "Establish the Conditions for Engagement", path: "/tools/conditions-of-engagement" },
    { name: "Make It Rewarding for Its Own Sake", path: "/tools/rewarding-for-own-sake" },
    { name: "Encourage Turn-Taking, Disclosure, and Iteration", path: "/tools/turn-taking-disclosure-iteration" },
    { name: "Give and Take Perspectives with Minimal Bias", path: "/tools/perspectives-with-minimal-bias" },
    { name: "Integrate Informational and Emotional Content", path: "/tools/informational-emotional-content" },
    { name: "Foster Diversity, Treating Differences as Valuable", path: "/tools/foster-diversity" },
  ],
  contributors: [
    { name: "Dr. Gil Eyal", role: "Professor of Sociology & Director, The Trust Collaboratory, Columbia University" },
    { name: "Dr. Cristian Capotescu", role: "Associate Director, The Trust Collaboratory, Columbia University" },
    { name: "Rev. Dr. Ian Rottenberg", role: "Dean of Religious Life & Director, Earl Hall Center, Columbia University" },
    { name: "Dr. Joshua Greene", role: "Founder of Tango; Professor of Psychology and Civil Discourse, Harvard University" },
    { name: "Canon Sarah Snyder", role: "Founder & Director, Rose Castle Foundation" },
    { name: "Cole Whetstone", role: "Founder, New York Philosophy Club" },
  ],
} as const;

export const writing: readonly Entry[] = [
  {
    title: toolkit.title,
    org: "Digital toolkit · 2026",
    description: toolkit.summary,
    href: "/toolkit",
  },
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
