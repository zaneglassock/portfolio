import Link from "next/link";

const interactives: { href: string; title: string; line?: string }[] = [
  { href: "/lab/phone", title: "Tech-Brained", line: "Apps are wired to re-wire us. Take it apart, one piece at a time." },
  { href: "/lab/subway", title: "Status Update", line: "What are people truly feeling? Try to read behind the screen." },
  { href: "/lab/finitude", title: "Finitude and Form", line: "What do we make when we don't know when it ends? You get one try." },
];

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
              <Link href={i.href}>{i.title}</Link>
              {i.line ? (
                <>
                  .<span className="ml-3">{i.line}</span>
                </>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
