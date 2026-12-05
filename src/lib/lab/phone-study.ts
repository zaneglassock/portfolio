/**
 * "What Was It For?" opt-in study: how it felt at each check-in (and what was
 * off then), and which features the player chose to keep at the end. Nothing
 * else is kept: no IP, no id, no time of day.
 */

import { z } from "zod";
import { feelings, layerIds, type LayerId } from "./phone";

/** Below this many answers, a figure stays hidden. */
export const MIN_RESPONSES = 5;

export const checkInKeys = ["two", "six", "all", "back"] as const;
export type CheckInKey = (typeof checkInKeys)[number];

const layer = z.enum(layerIds);

export const phoneResponseSchema = z.object({
  checkins: z
    .array(z.object({ key: z.enum(checkInKeys), off: z.array(layer).max(layerIds.length), feeling: z.enum(feelings) }))
    .max(checkInKeys.length),
  kept: z.array(layer).max(layerIds.length),
});
export type PhoneResponse = z.infer<typeof phoneResponseSchema>;
export type StoredPhoneResponse = PhoneResponse & { day: string };

export type PhoneSummary = {
  n: number;
  /** Share of people who kept each feature on, once there are enough people. */
  kept?: Record<LayerId, number>;
  /** For each check-in: how many answered, and the share giving each feeling. */
  felt: Partial<Record<CheckInKey, { n: number; shares?: Record<string, number> }>>;
};

export function summarizePhone(rows: StoredPhoneResponse[]): PhoneSummary {
  const n = rows.length;
  const out: PhoneSummary = { n, felt: {} };
  if (n >= MIN_RESPONSES) {
    out.kept = Object.fromEntries(layerIds.map((id) => [id, rows.filter((r) => r.kept.includes(id)).length / n])) as Record<LayerId, number>;
  }
  for (const key of checkInKeys) {
    const answers = rows.flatMap((r) => r.checkins.filter((c) => c.key === key).map((c) => c.feeling));
    if (!answers.length) continue;
    out.felt[key] =
      answers.length >= MIN_RESPONSES
        ? { n: answers.length, shares: Object.fromEntries(feelings.map((f) => [f, answers.filter((a) => a === f).length / answers.length])) }
        : { n: answers.length };
  }
  return out;
}
