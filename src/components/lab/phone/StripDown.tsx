"use client";

import { useRef, useState } from "react";
import { allOn, feelings, layerIds, layers, type LayerId, type Layers } from "@/lib/lab/phone";
import { MIN_RESPONSES, type CheckInKey, type PhoneSummary } from "@/lib/lab/phone-study";
import { Phone } from "./Phone";

/**
 * "What Was It For?": an app with everything on. Switch off any feature, in
 * any order, or all at once; each one you take away explains itself. Now and
 * then (not every time) it asks how the phone feels. Switch things back on
 * whenever you like.
 */

const btn = "border border-ink px-4 py-2 hover:bg-ink hover:text-paper disabled:opacity-40";
const byId = Object.fromEntries(layers.map((l) => [l.id, l])) as Record<LayerId, (typeof layers)[number]>;
const allOff = Object.fromEntries(layerIds.map((id) => [id, false])) as Layers;

const isAllOff = (l: Layers) => layerIds.every((id) => !l[id]);

type CheckIn = { key: CheckInKey; why: string; off: LayerId[]; feeling?: string };

export function StripDown() {
  const [on, setOn] = useState<Layers>(allOn);
  const [queue, setQueue] = useState<LayerId[]>([]);
  const [checkIn, setCheckIn] = useState<CheckIn | null>(null);
  const [answers, setAnswers] = useState<CheckIn[]>([]);
  const [reachedOff, setReachedOff] = useState(false);
  const fired = useRef(new Set<string>());

  /** Check in now and then: after a couple of changes, at six, when it's all gone, and the first time something comes back. */
  const maybeCheckIn = (next: Layers, prev: Layers, wasOff: boolean) => {
    const off = layerIds.filter((id) => !next[id]);
    const back = layerIds.filter((id) => next[id] && !prev[id]);
    const once = (key: CheckInKey, why: string) => {
      if (fired.current.has(key)) return;
      fired.current.add(key);
      setCheckIn({ key, why, off });
    };
    if (off.length === layerIds.length) return once("all", "Everything is off.");
    if (back.length && wasOff) return once("back", back.length === 1 ? `${byId[back[0]].name} is back.` : "Some of it is back.");
    if (off.length >= 6) return once("six", `${off.length} of ${layerIds.length} are off.`);
    if (off.length >= 2) return once("two", `${off.length} of ${layerIds.length} are off.`);
  };

  const apply = (next: Layers) => {
    const prev = on;
    const taken = layerIds.filter((id) => prev[id] && !next[id]);
    setOn(next);
    // Explanations for what was just taken away go first, in the order of the list.
    setQueue((q) => [...taken, ...q.filter((id) => !taken.includes(id) && !next[id])]);
    if (isAllOff(next)) setReachedOff(true);
    maybeCheckIn(next, prev, reachedOff);
  };

  const toggle = (id: LayerId) => apply({ ...on, [id]: !on[id] });

  const answer = (feeling?: string) => {
    if (checkIn && feeling) setAnswers((a) => [...a, { ...checkIn, feeling }]);
    setCheckIn(null);
  };

  const current = queue[0] ? byId[queue[0]] : null;
  const offCount = layerIds.filter((id) => !on[id]).length;

  return (
    <div className="grid items-start gap-10 md:grid-cols-[300px_1fr]">
      <div className="md:sticky md:top-6">
        <Phone on={on} feedKey="free" />
      </div>

      <div className="measure space-y-8">
        {offCount === 0 && !reachedOff ? (
          <p className="text-lg leading-relaxed">
            This is an app with everything turned on. Scroll for a while, the way you usually would. Tap the heart; double-tap a
            video. Then switch off whatever you like, one at a time or all at once. The posts stay the same.
          </p>
        ) : null}

        {/* The switches */}
        <section aria-labelledby="features" className="space-y-3">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="features" className="text-2xl">
              Features
            </h2>
            <span className="text-sm text-ink-faint">{layerIds.length - offCount} of {layerIds.length} on</span>
          </div>
          <ul className="grid gap-x-6 border-t border-ink sm:grid-cols-2">
            {layers.map((l) => (
              <li key={l.id} className="border-b border-rule">
                <button
                  type="button"
                  role="switch"
                  aria-checked={on[l.id]}
                  onClick={() => toggle(l.id)}
                  className="flex w-full items-center justify-between gap-3 py-2.5 text-left hover:bg-surface"
                >
                  <span className={on[l.id] ? "" : "text-ink-faint line-through"}>{l.name}</span>
                  <span
                    aria-hidden="true"
                    className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors ${on[l.id] ? "border-ink bg-ink" : "border-rule-strong bg-paper"}`}
                  >
                    <span className={`absolute top-0.5 h-3.5 w-3.5 rounded-full transition-[left] ${on[l.id] ? "left-[1.1rem] bg-paper" : "left-0.5 bg-rule-strong"}`} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-1">
            <button type="button" className={btn} disabled={offCount === layerIds.length} onClick={() => apply(allOff)}>
              Turn everything off
            </button>
            <button type="button" className={btn} disabled={offCount === 0} onClick={() => apply(allOn)}>
              Turn everything back on
            </button>
          </div>
        </section>

        {offCount === 0 && !reachedOff ? <Finding m={measured[0]} /> : null}

        {/* A check-in, now and then */}
        {checkIn ? (
          <section aria-live="polite" className="space-y-3 border-l-2 border-ink pl-4">
            <p className="text-lg">{checkIn.why} Scroll for a moment. How does it feel now?</p>
            <div className="flex flex-wrap gap-2">
              {feelings.map((f) => (
                <button key={f} type="button" onClick={() => answer(f)} className="border border-rule px-3 py-1.5 text-sm hover:border-ink">
                  {f}
                </button>
              ))}
              <button type="button" onClick={() => answer()} className="px-2 py-1.5 text-sm text-ink-faint underline underline-offset-2">
                Not now
              </button>
            </div>
          </section>
        ) : null}

        {/* What the last thing taken away was for */}
        {current ? (
          <section aria-live="polite" className="space-y-4">
            <p className="eyebrow">
              {current.name}, off{queue.length > 1 ? ` · ${queue.length - 1} more to read` : ""}
            </p>
            <h2 className="text-3xl">What was it for?</h2>
            <p className="text-ink-muted">{current.gone}</p>
            {measured
              .filter((m) => m.for === current.id)
              .map((m) => (
                <Finding key={m.label} m={m} />
              ))}
            <dl className="space-y-4 border-t border-rule pt-4">
              <div>
                <dt className="eyebrow">What it was for</dt>
                <dd className="mt-1 text-lg leading-relaxed">{current.forWhat}</dd>
              </div>
              <div>
                <dt className="eyebrow">What it does to you</dt>
                <dd className="mt-1 text-lg leading-relaxed">{current.does}</dd>
              </div>
              <div>
                <dt className="eyebrow">What you can do</dt>
                <dd className="mt-1 text-lg leading-relaxed">{current.youCan}</dd>
              </div>
            </dl>
            <p className="text-sm text-ink-faint">
              {current.sources.length > 1 ? "Sources: " : "Source: "}
              {current.sources.map((src, i) => (
                <span key={src.href}>
                  {i ? "; " : ""}
                  <a href={src.href} target="_blank" rel="noopener noreferrer">
                    {src.label}
                  </a>
                </span>
              ))}
            </p>
            <button type="button" className={btn} onClick={() => setQueue((q) => q.slice(1))}>
              {queue.length > 1 ? `Next: ${byId[queue[1]].name}` : "Done"}
            </button>
          </section>
        ) : null}

        {reachedOff && !current ? <Reflection answers={answers} on={on} /> : null}
      </div>
    </div>
  );
}

/** What has been measured, in studies we checked. Each line links to its source. */
type Measured = { for: LayerId; figure?: string; unit?: string; text: string; label: string; href: string };
const measured: Measured[] = [
  {
    for: "pings",
    figure: "64",
    unit: "notifications a day",
    text: "People received about 64 notifications a day, and usually looked at them within minutes, even with the phone on silent.",
    label: "Pielot et al., 2014",
    href: "https://doi.org/10.1145/2628363.2628364",
  },
  {
    for: "color",
    figure: "38",
    unit: "fewer minutes a day",
    text: "Students who set their phones to grayscale for 8 to 10 days spent about 38 fewer minutes a day on them, mostly on social media and browsing.",
    label: "Holte & Ferraro, 2020",
    href: "https://doi.org/10.1080/03623319.2020.1737461",
  },
  {
    for: "color",
    figure: "20",
    unit: "fewer minutes, the same unlocks",
    text: "In a second study, a week in grayscale cut about 20 minutes a day, but people unlocked their phones just as often.",
    label: "Dekker & Baumgartner, 2023",
    href: "https://doi.org/10.1177/20501579231212062",
  },
  {
    for: "rewards",
    figure: "1M+",
    unit: "posts studied",
    text: "Across more than a million posts by 4,168 people, people posted sooner after getting more likes, the way reward learning predicts.",
    label: "Lindström et al., 2021",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7910435/",
  },
  {
    for: "numbers",
    text: "Teenagers shown photos with many likes were more likely to like them too, and brain regions linked to reward were more active.",
    label: "Sherman et al., 2016",
    href: "https://doi.org/10.1177/0956797616645673",
  },
  {
    for: "pings",
    figure: "3",
    unit: "batches a day",
    text: "Getting notifications in three batches a day left people more attentive and less stressed; turning them off entirely made some more anxious.",
    label: "Fitz et al., 2019",
    href: "https://scholars.duke.edu/publication/1402953",
  },
  {
    for: "algorithm",
    figure: "+36%",
    unit: "time on TikTok",
    text: "When Instagram users were switched to a chronological feed for three months, they spent less time on Instagram, and their time on TikTok rose 36%.",
    label: "Guess et al., 2023",
    href: "https://doi.org/10.1126/science.abp9364",
  },
];

/** A finding, set large: the figure first, then what it means. */
function Finding({ m }: { m: Measured }) {
  return (
    <div className="border-t border-rule pt-3">
      {m.figure ? (
        <p className="flex items-baseline gap-3">
          <span className="text-5xl leading-none">{m.figure}</span>
          <span className="text-ink-muted">{m.unit}</span>
        </p>
      ) : null}
      <p className="mt-2 leading-relaxed">
        {m.text}{" "}
        <a href={m.href} target="_blank" rel="noopener noreferrer" className="text-sm whitespace-nowrap">
          {m.label}
        </a>
      </p>
    </div>
  );
}

const whenLabel: Record<CheckInKey, string> = {
  two: "With two features off",
  six: "With six off",
  all: "With everything off",
  back: "When something came back",
};

function Reflection({ answers, on }: { answers: CheckIn[]; on: Layers }) {
  const [consent, setConsent] = useState(false);
  const [saved, setSaved] = useState(false);
  const [others, setOthers] = useState<PhoneSummary | null>(null);
  const keep = async () => {
    const kept = layerIds.filter((id) => on[id]);
    try {
      if (consent) {
        await fetch("/api/lab/phone", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ checkins: answers.map(({ key, off, feeling }) => ({ key, off, feeling })), kept }),
        });
      }
      const r = await fetch("/api/lab/phone");
      if (r.ok) setOthers((await r.json()) as PhoneSummary);
    } catch {
      // The comparison is extra; without it, the page still ends.
    }
    setSaved(true);
  };
  return (
    <section className="space-y-6 border-t border-ink pt-6">
      <h2 className="text-3xl">The same twelve posts</h2>
      <p className="text-lg leading-relaxed">
        Nothing you saw changed: the sunset, the pasta, the dog who heard the word walk. Only the form around them did.
      </p>
      <div>
        <h3 className="eyebrow">What has been measured</h3>
        <ul className="mt-2 space-y-3 border-t border-rule pt-3">
          {measured.map((m) => (
            <li key={m.label} className="leading-relaxed">
              {m.text}{" "}
              <a href={m.href} target="_blank" rel="noopener noreferrer" className="text-sm whitespace-nowrap">
                {m.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {answers.length ? (
        <table className="w-full text-left">
          <caption className="sr-only">How it felt at each check-in</caption>
          <thead className="text-sm text-ink-faint">
            <tr className="border-b border-rule">
              <th className="py-2 pr-4 font-normal">When</th>
              <th className="py-2 font-normal">It felt</th>
            </tr>
          </thead>
          <tbody>
            {answers.map((a, i) => (
              <tr key={i} className="border-b border-rule align-top">
                <td className="py-2 pr-4 text-ink-muted">
                  {a.off.length === layerIds.length ? "Everything off" : a.off.length === 0 ? "Everything on" : `Off: ${a.off.map((id) => byId[id].name.toLowerCase()).join(", ")}`}
                </td>
                <td className="py-2">{a.feeling}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      <p className="text-lg leading-relaxed">
        Put back only what you want, with the switches above. Each piece was added for a reason, and most of those reasons were
        about keeping you there. None of them is evil on its own, and some you might want back. What matters is whether you
        chose it.
      </p>
      <p className="text-2xl">What would you put back, if anyone had asked you first?</p>
      {!saved ? (
        <div className="space-y-3 border-t border-rule pt-4">
          <label className="flex items-start gap-3 text-ink-muted">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1.5" />
            <span>
              Add my choices to a small study: what I kept on, and how it felt at each check-in. Nothing else is kept, and
              nothing that identifies me.
            </span>
          </label>
          <button type="button" className={btn} onClick={keep}>
            These are the ones I&apos;d keep
          </button>
        </div>
      ) : (
        <Others others={others} kept={layerIds.filter((id) => on[id])} />
      )}
      <p className="text-sm text-ink-faint">The app, the people and the numbers in it are invented. The studies are real.</p>
    </section>
  );
}

/** How everyone else chose: shown only from real answers, and only past a minimum. */
function Others({ others, kept }: { others: PhoneSummary | null; kept: LayerId[] }) {
  if (!others) return <p className="text-ink-faint">You kept {kept.length ? kept.map((id) => byId[id].name.toLowerCase()).join(", ") : "nothing"}.</p>;
  const pct = (x: number) => `${Math.round(x * 100)}%`;
  return (
    <section className="space-y-4 border-t border-rule pt-4">
      <h3 className="text-xl">How others chose</h3>
      <p className="text-ink-muted">You kept {kept.length ? kept.map((id) => byId[id].name.toLowerCase()).join(", ") : "nothing"}.</p>
      {others.kept ? (
        <ul className="space-y-1.5">
          {layers.map((l) => (
            <li key={l.id} className="grid grid-cols-[9rem_1fr_3rem] items-center gap-3 text-sm">
              <span>{l.name}</span>
              <span className="h-2 border border-ink">
                <span className="block h-full bg-ink" style={{ width: pct(others.kept![l.id]) }} />
              </span>
              <span className="text-ink-muted">{pct(others.kept![l.id])}</span>
            </li>
          ))}
          <li className="pt-1 text-sm text-ink-faint">Share of {others.n} people who kept each feature on.</li>
        </ul>
      ) : (
        <p className="text-sm text-ink-faint">
          What others kept appears here once {MIN_RESPONSES} people have taken part ({others.n} so far).
        </p>
      )}
      {Object.entries(others.felt).map(([key, f]) => {
        if (!f?.shares) return null;
        const [top, share] = Object.entries(f.shares).sort((a, b) => b[1] - a[1])[0];
        return (
          <p key={key} className="text-sm">
            {whenLabel[key as CheckInKey]}, {pct(share)} of {f.n} people said: {top.toLowerCase()}.
          </p>
        );
      })}
    </section>
  );
}
