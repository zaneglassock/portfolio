import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { ClosenessLine, ShareBars } from "@/components/lab/results/Charts";
import { feelings, layers } from "@/lib/lab/phone";
import { MIN_RESPONSES as PHONE_MIN, checkInKeys, summarizePhone, type CheckInKey, type StoredPhoneResponse } from "@/lib/lab/phone-study";
import { getStore } from "@/lib/lab/store";
import { FEELING, cueOf, levelLabel, levels, strangers } from "@/lib/lab/subway";
import { MIN_RESPONSES as SUBWAY_MIN, summarize, type StoredResponse } from "@/lib/lab/subway-study";

export const metadata: Metadata = {
  title: "Results",
  description: "What players of Tech-Brained and Status Update chose and guessed, in aggregate.",
  robots: { index: false },
};

const checkInName: Record<CheckInKey, string> = {
  two: "Two or more off",
  six: "Six or more off",
  all: "Everything off",
  back: "Something back on",
};

const pct = (v: number) => `${Math.round(v * 100)}%`;
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function NotYet({ n, min, what }: { n: number; min: number; what: string }) {
  return (
    <p className="text-ink-muted">
      {n === 0 ? "No responses yet." : `${plural(n, what, `${what}s`)} so far.`} Figures appear once there are {min}, so no one
      person&apos;s answers can be picked out.
    </p>
  );
}

async function TechBrained() {
  await connection();
  const s = summarizePhone(await getStore<StoredPhoneResponse>("phone").all());
  const answered = checkInKeys.filter((k) => s.felt[k]?.shares);
  return (
    <section aria-labelledby="tb" className="measure space-y-5 border-t border-ink pt-4">
      <h2 id="tb" className="text-2xl">
        Tech-Brained
      </h2>
      <p>
        At the end, each player chooses which of the nine features to put back. <span className="text-ink-muted">({plural(s.n, "player", "players")} took part.)</span>
      </p>
      {s.kept ? (
        <figure className="space-y-2">
          <ShareBars
            rows={layers.map((l) => ({ name: l.name, share: s.kept![l.id] }))}
            label={`Share of players who kept each feature: ${layers.map((l) => `${l.name} ${pct(s.kept![l.id])}`).join(", ")}.`}
          />
          <figcaption className="text-sm text-ink-muted">Share of players who kept each feature on, most kept first.</figcaption>
        </figure>
      ) : (
        <NotYet n={s.n} min={PHONE_MIN} what="response" />
      )}
      {answered.length ? (
        <div className="space-y-2">
          <h3 className="text-lg">How it felt along the way</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Share of answers giving each feeling, at each check-in</caption>
              <thead>
                <tr className="border-b border-ink">
                  <th scope="col" className="py-1.5 pr-3 font-normal italic">
                    When asked
                  </th>
                  {feelings.map((f) => (
                    <th key={f} scope="col" className="px-1.5 py-1.5 text-right font-normal leading-tight italic">
                      {f}
                    </th>
                  ))}
                  <th scope="col" className="py-1.5 pl-2 text-right font-normal italic">
                    n
                  </th>
                </tr>
              </thead>
              <tbody>
                {answered.map((k) => {
                  const row = s.felt[k]!;
                  const top = Math.max(...feelings.map((f) => row.shares![f]));
                  return (
                    <tr key={k} className="border-b border-rule">
                      <th scope="row" className="py-1.5 pr-3 font-normal">
                        {checkInName[k]}
                      </th>
                      {feelings.map((f) => (
                        <td key={f} className={`px-1.5 py-1.5 text-right tabular-nums ${row.shares![f] === top ? "font-bold" : "text-ink-muted"}`}>
                          {pct(row.shares![f])}
                        </td>
                      ))}
                      <td className="py-1.5 pl-2 text-right text-ink-muted tabular-nums">{row.n}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-ink-muted">The most common answer in each row is in bold. A check-in shows once {PHONE_MIN} people have answered it.</p>
        </div>
      ) : null}
    </section>
  );
}

async function StatusUpdate() {
  await connection();
  const s = summarize(await getStore<StoredResponse>("subway").all());
  const total = strangers.reduce((a, st) => a + (s[st.name]?.n ?? 0), 0);
  const labels = levels.map((l) => levelLabel[l]);
  return (
    <section aria-labelledby="su" className="measure space-y-5 border-t border-ink pt-4">
      <h2 id="su" className="text-2xl">
        Status Update
      </h2>
      <p>
        Players meet three people six ways and guess how each one is. Closeness is how near the guess landed to how the person
        really was: 100% is exact. <span className="text-ink-muted">({plural(total, "response", "responses")} in all.)</span>
      </p>
      <div className="space-y-8">
        {strangers.map((st) => {
          const sum = s[st.name] ?? { n: 0 };
          return (
            <div key={st.name} className="space-y-2">
              <h3 className="text-lg">
                {st.name} <span className="text-base text-ink-muted">({plural(sum.n, "response", "responses")})</span>
              </h3>
              {sum.levels ? (
                <>
                  <ClosenessLine
                    points={sum.levels.map((l) => l.closeness)}
                    labels={labels}
                    label={`How close guesses about ${st.name} came, by medium: ${sum.levels.map((l, i) => `${labels[i]} ${pct(l.closeness)}`).join(", ")}.`}
                  />
                  <table className="w-full border-collapse text-left text-[0.95rem]">
                    <caption className="sr-only">{`What players went by most, for ${st.name}, at each medium`}</caption>
                    <thead>
                      <tr className="border-b border-ink">
                        <th scope="col" className="py-1.5 pr-3 font-normal italic">
                          Medium
                        </th>
                        <th scope="col" className="py-1.5 pr-3 font-normal italic">
                          Went by most
                        </th>
                        <th scope="col" className="py-1.5 text-right font-normal italic">
                          Close
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {sum.levels.map((l, i) => (
                        <tr key={i} className="border-b border-rule">
                          <th scope="row" className="py-1.5 pr-3 font-normal">
                            {labels[i]}
                          </th>
                          <td className="py-1.5 pr-3">
                            {l.topCue === FEELING ? <span className="italic">Just a feeling</span> : (cueOf(st, l.topCue)?.label ?? "—")}{" "}
                            <span className="text-ink-muted">({pct(l.topCueShare)})</span>
                          </td>
                          <td className="py-1.5 text-right tabular-nums">{pct(l.closeness)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              ) : (
                <NotYet n={sum.n} min={SUBWAY_MIN} what="response" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function ResultsPage() {
  return (
    <div className="space-y-10 pb-6">
      <header className="measure">
        <p className="eyebrow">Interactives · Results</p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-[2.75rem]">What players did</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">
          Both games ask, at the end, whether a player&apos;s answers may join a small study. These are those answers, in
          aggregate, as they stand now. No one&apos;s individual answers are shown, and nothing that could identify a player is kept.
        </p>
      </header>
      <Suspense fallback={<p className="measure text-ink-muted">Counting…</p>}>
        <TechBrained />
      </Suspense>
      <Suspense fallback={<p className="measure text-ink-muted">Counting…</p>}>
        <StatusUpdate />
      </Suspense>
    </div>
  );
}
