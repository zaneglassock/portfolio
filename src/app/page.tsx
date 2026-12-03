import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { press, writing } from "@/lib/profile";
import { getProject, projectsBySection } from "@/lib/site";

const civicHighlights = [
  {
    title: "American Dialogues",
    role: "Co-founder, Director, Board Treasurer",
    body: "A public dialogue forum in Manhattan parks and town squares, featured in The Wall Street Journal as a model for civic reconnection. Incorporated as a 501(c)(3) in New York State, with pilot events extended to Philadelphia.",
    stat: "800+ New Yorkers · 30+ events · 8+ locations",
  },
  {
    title: "Listening Tables & the Trust Collaboratory",
    role: "Student Fellow, Research Assistant",
    body: "Structured dialogue sessions across Columbia, and research under Professor Gil Eyal on trust and relationship-building across difference. Redesigned the Collaboratory's dialogue facilitation guide around research on cognition.",
    stat: "20+ sessions · 1,000+ students, faculty, administrators, and Trustees",
  },
  {
    title: "Columbia Summer Institute for Dialogue and Civic Practice",
    role: "Co-founder, Student Fellow",
    body: "Co-founded an institute that trained high school students in qualitative interviewing and coding, carrying 8 research projects through to final portfolios and symposium presentations.",
    stat: "8 student research projects",
  },
] as const;

export default function Home() {
  const steelman = getProject("steelman");
  const upcoming = projectsBySection("artifact").filter((p) => p.status !== "live");
  const fieldTools = getProject("field-tools");

  return (
    <div className="space-y-24">
      {/* Portrait */}
      <header className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16">
        <div>
          <p className="eyebrow">Cognitive Science · Columbia University</p>
          <h1 className="mt-5 text-4xl leading-[1.12] sm:text-5xl lg:text-[3.4rem]">
            How do the environments we reason in, and the machines we increasingly reason{" "}
            <em>with</em>, shape what we come to believe?
          </h1>
          <div className="mt-8 max-w-[62ch] space-y-5 text-lg leading-relaxed text-ink-muted">
            <p>
              I&apos;m Zane Glassock, a Cognitive Science student at Columbia College (Class of
              2027). I study how informational environments and conversational technologies
              shape human judgment, epistemic humility, and civic discourse, and how to design
              them so they make us better at disagreeing rather than more certain we are right.
            </p>
            <p>
              That question runs through work in the lab and in the room: research on social
              trust at the Trust Collaboratory and Columbia&apos;s Listening Tables, interactive
              research instruments, and American Dialogues, the public dialogue forum I
              co-founded in Manhattan&apos;s parks and town squares.
            </p>
          </div>
        </div>

        <aside aria-label="Affiliations" className="self-end border-t border-rule pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <p className="eyebrow">At Columbia</p>
          <ul className="mt-4 space-y-3 text-[0.95rem] leading-snug">
            <li>
              Trust Collaboratory
              <span className="block text-sm text-ink-muted">Student Fellow, Research Assistant</span>
            </li>
            <li>
              Listening Tables
              <span className="block text-sm text-ink-muted">Qualitative research</span>
            </li>
            <li>
              Undergraduate Committee on Global Thought
              <span className="block text-sm text-ink-muted">Co-Chair; Bartsch Fellow</span>
            </li>
            <li>
              Zuckerman Institute
              <span className="block text-sm text-ink-muted">Public neuroscience education</span>
            </li>
          </ul>
          <p className="eyebrow mt-8">Co-founder</p>
          <ul className="mt-3 space-y-2 text-[0.95rem] leading-snug">
            <li>American Dialogues</li>
            <li>Columbia Summer Institute for Dialogue and Civic Practice</li>
          </ul>
        </aside>
      </header>

      {/* Interactive artifacts */}
      <Section
        id="artifacts"
        eyebrow="Selected interactive artifacts"
        title="Instruments you can push on"
        lede="Each prototype is an empirical probe: a small, inspectable tool that makes a testable claim about how conversational systems should behave."
      >
        <article className="group relative grid gap-8 rounded-md border border-rule-strong bg-surface p-8 transition-colors hover:border-ink sm:p-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              Live now
            </p>
            <h3 className="mt-3 text-3xl sm:text-4xl">
              <Link
                href={steelman.href}
                className="no-underline after:absolute after:inset-0 after:content-['']"
              >
                {steelman.title}
              </Link>
            </h3>
            <p className="mt-4 max-w-[55ch] text-lg leading-relaxed text-ink-muted">
              {steelman.summary}
            </p>
          </div>
          <div className="flex flex-col justify-between gap-6 border-t border-rule pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="font-serif text-xl leading-snug italic text-ink">{steelman.question}</p>
            <span className="text-sm text-ink-muted group-hover:text-ink">Open the lab →</span>
          </div>
        </article>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {upcoming.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      {/* Field & civic */}
      <Section
        id="field"
        eyebrow="Selected field & civic architecture"
        title="Built for real conversations"
        lede="Dialogue programs and the tools built to run them, where the questions behind the prototypes first surfaced."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {civicHighlights.map((item) => (
            <article key={item.title} className="flex flex-col rounded-md border border-rule p-6">
              <p className="eyebrow">{item.role}</p>
              <h3 className="mt-3 text-2xl">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-muted">{item.body}</p>
              {item.stat ? (
                <p className="mt-auto pt-5 font-mono text-xs text-ink-faint">{item.stat}</p>
              ) : null}
            </article>
          ))}
          <ProjectCard project={fieldTools} />
        </div>
      </Section>

      {/* Press & writing */}
      <Section id="press" eyebrow="Selected press & writing" title="In print">
        <ul className="divide-y divide-rule border-y border-rule">
          {press.map((item) => (
            <li key={item.title} className="grid gap-2 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <p className="eyebrow sm:pt-1.5">
                {item.org}
                {item.period ? <span className="mt-1 block">{item.period}</span> : null}
              </p>
              <div>
                <p className="font-serif text-2xl">
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </p>
                {item.description ? (
                  <p className="mt-2 leading-relaxed text-ink-muted">{item.description}</p>
                ) : null}
              </div>
            </li>
          ))}
          {writing.map((item) => (
            <li key={item.title} className="grid gap-2 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <p className="eyebrow sm:pt-1.5">{item.org}</p>
              <div>
                <p className="font-serif text-2xl">
                  {item.href ? <Link href={item.href}>{item.title}</Link> : item.title}
                </p>
                {item.description ? (
                  <p className="mt-2 max-w-[65ch] leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link href="/media" className="text-ink-muted">
            All press and media →
          </Link>
        </p>
      </Section>
    </div>
  );
}
