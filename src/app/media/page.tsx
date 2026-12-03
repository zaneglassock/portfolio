import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { press, writing } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Media",
  description: "Press coverage and writing by and about Zane Glassock and American Dialogues.",
};

export default function MediaPage() {
  return (
    <div className="space-y-20">
      <PageHeader
        eyebrow="Media"
        title="Press & writing"
        lede="Coverage of the dialogue work, and writing that translates research on conversation across difference for the people who practice it."
      />

      <Section id="press" eyebrow="Press" title="Coverage">
        <ul className="divide-y divide-rule border-y border-rule">
          {press.map((item) => (
            <li key={item.title} className="py-8">
              <p className="font-serif text-3xl italic">{item.org}</p>
              <p className="mt-2 text-lg text-ink-muted">
                {item.href ? <a href={item.href}>{item.title}</a> : item.title}
                {item.period ? <span className="ml-3 font-mono text-xs">{item.period}</span> : null}
              </p>
            </li>
          ))}
        </ul>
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
