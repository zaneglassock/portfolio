import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { EntryList } from "@/components/EntryList";
import { presentations, press, writing } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Media",
  description: "Press coverage and writing by and about Zane Glassock and American Dialogues.",
};

export default function MediaPage() {
  return (
    <div className="space-y-20">
      <PageHeader
        eyebrow="Media"
        title="Press, talks & writing"
        lede="Coverage of the dialogue work, and writing that translates research on conversation across difference for the people who practice it."
      />

      <Section id="press" eyebrow="Press" title="Coverage">
        <ul className="divide-y divide-rule border-y border-rule">
          {press.map((item) => (
            <li key={item.title} className="py-8">
              <p className="eyebrow">
                {item.org}
                {item.period ? <span className="ml-3">{item.period}</span> : null}
              </p>
              <p className="mt-3 font-serif text-3xl leading-snug">
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </p>
              {item.description ? (
                <p className="mt-2 text-ink-muted">{item.description}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="talks" eyebrow="Talks" title="Presentations">
        <EntryList entries={presentations} />
      </Section>

      <Section id="writing" eyebrow="Writing" title="Selected writing">
        <ul className="divide-y divide-rule border-y border-rule">
          {writing.map((item) => (
            <li key={item.title} className="grid gap-2 py-8 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <p className="eyebrow sm:pt-2">{item.org}</p>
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
      </Section>
    </div>
  );
}
