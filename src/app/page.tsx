import Link from "next/link";

const interactives = [
  { href: "/lab/phone", title: "Tech-Brained", line: "An app with everything turned on, taken apart one piece at a time." },
  {
    href: "/lab/subway",
    title: "Status Update",
    line: "Meet the same person six ways, from a like to the seat across from them on the train.",
  },
] as const;

export default function Home() {
  return (
    <div className="measure pt-[12vh]">
      <h1 className="text-4xl leading-tight">Zane Glassock</h1>
      <p className="mt-4 text-xl">New site coming soon.</p>
      <p className="mt-4 text-lg">
        <a href="mailto:zeg2106@columbia.edu">zeg2106@columbia.edu</a>
      </p>
      <section aria-labelledby="interactives" className="mt-14 border-t border-rule pt-6">
        <h2 id="interactives" className="text-xl">
          Interactives
        </h2>
        <ul className="mt-3 space-y-3 text-lg">
          {interactives.map((i) => (
            <li key={i.href}>
              <Link href={i.href}>{i.title}</Link>. {i.line}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
