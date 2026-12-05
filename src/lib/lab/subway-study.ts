/**
 * The Subway Car's opt-in study: what one player guessed about one stranger,
 * medium by medium, and which cue they went by. Nothing else is kept: no IP,
 * no id, no way to join one player's three responses together.
 */

import { z } from "zod";
import { FEELING, closeness, cueOf, levels, strangers } from "./subway";

/** Below this many responses, "how others read them" stays hidden. */
export const MIN_RESPONSES = 5;

const cueSchema = z.string().regex(new RegExp(`^(?:[0-5]-[0-9]|${FEELING})$`));
const coord = z.number().min(-1).max(1);

export const responseSchema = z.object({
  stranger: z.enum(strangers.map((s) => s.name) as [string, ...string[]]),
  guesses: z.array(z.object({ x: coord, y: coord, cue: cueSchema })).length(levels.length),
}).refine(
  // Each cue must be one this stranger actually offers at that medium.
  (r) => {
    const s = strangers.find((st) => st.name === r.stranger)!;
    return r.guesses.every((g, l) => g.cue === FEELING || (g.cue.startsWith(`${l}-`) && !!cueOf(s, g.cue)));
  },
);
export type Response = z.infer<typeof responseSchema>;

/** As stored: the response and the day it arrived (no time of day). */
export type StoredResponse = Response & { day: string };

export type LevelSummary = {
  /** Mean closeness to the truth, 0 to 1. */
  closeness: number;
  /** The cue players went by most often, and the share who did. */
  topCue: string;
  topCueShare: number;
};

export type StrangerSummary = { n: number; levels?: LevelSummary[] };
export type Summary = Record<string, StrangerSummary>;

export function summarize(rows: StoredResponse[]): Summary {
  const out: Summary = {};
  for (const s of strangers) {
    const mine = rows.filter((r) => r.stranger === s.name);
    if (mine.length < MIN_RESPONSES) {
      out[s.name] = { n: mine.length };
      continue;
    }
    out[s.name] = {
      n: mine.length,
      levels: levels.map((_, l) => {
        const counts = new Map<string, number>();
        let total = 0;
        for (const r of mine) {
          total += closeness(r.guesses[l], s.truth);
          counts.set(r.guesses[l].cue, (counts.get(r.guesses[l].cue) ?? 0) + 1);
        }
        const [topCue, top] = [...counts].sort((a, b) => b[1] - a[1])[0];
        return { closeness: total / mine.length, topCue, topCueShare: top / mine.length };
      }),
    };
  }
  return out;
}
