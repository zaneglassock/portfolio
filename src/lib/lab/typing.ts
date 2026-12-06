/**
 * The script format for the typing engine ("a book as it's being written").
 *
 * Write plain text. It is typed out live, with a human rhythm.
 *
 *   A blank line                 starts a new paragraph. A single line break is kept.
 *   {pause 1.5}                  stop for 1.5 seconds.
 *   {slow}  {fast}  {normal}     typing speed. Or {speed 0.6} (1 is normal).
 *   {wait}                       stop until the reader clicks, taps or presses a key.
 *   {page}                       clear the page and start a fresh one.
 *   {change: old -> new}         type "old", hesitate, delete it, type "new".
 *   {delete 4}                   delete the last 4 characters, visibly.
 *   {onreturn: text}             the next time the reader leaves the tab and
 *                                comes back, type this (once), then carry on.
 *   {onidle 12: text}            at the next {wait}, if the reader does nothing
 *                                for 12 seconds, type this (once).
 *   {{time}}                     how long they've been reading: "about two minutes".
 *   {{away}}                     how often they've left: "not once", "twice", "4 times".
 *
 * A line holding only commands adds no line break. Text inside {onreturn: …}
 * and {onidle …: …} can use the other commands too.
 */

export type Op =
  | { t: "text"; s: string }
  | { t: "break" } // single line break
  | { t: "para" }
  | { t: "pause"; s: number }
  | { t: "speed"; v: number }
  | { t: "wait" }
  | { t: "page" }
  | { t: "delete"; n: number }
  | { t: "change"; from: string; to: string }
  | { t: "onreturn"; ops: Op[] }
  | { t: "onidle"; s: number; ops: Op[] };

/** Splits one line into text and top-level {commands}, respecting nested braces. */
function tokens(line: string): ({ text: string } | { cmd: string })[] {
  const out: ({ text: string } | { cmd: string })[] = [];
  let buf = "";
  let i = 0;
  while (i < line.length) {
    if (line.startsWith("{{", i)) {
      const end = line.indexOf("}}", i);
      if (end !== -1) {
        buf += line.slice(i, end + 2); // variables stay in the text
        i = end + 2;
        continue;
      }
    }
    if (line[i] === "{") {
      let depth = 0;
      let j = i;
      for (; j < line.length; j++) {
        if (line[j] === "{") depth++;
        else if (line[j] === "}" && --depth === 0) break;
      }
      if (j < line.length) {
        if (buf) out.push({ text: buf });
        buf = "";
        out.push({ cmd: line.slice(i + 1, j).trim() });
        i = j + 1;
        continue;
      }
    }
    buf += line[i++];
  }
  if (buf) out.push({ text: buf });
  return out;
}

function command(cmd: string): Op[] {
  const [head, ...rest] = cmd.split(/[\s:]+/);
  const arg = cmd.slice(head.length).replace(/^\s*:?\s*/, "");
  switch (head.toLowerCase()) {
    case "pause":
      return [{ t: "pause", s: Number(rest[0]) || 1 }];
    case "slow":
      return [{ t: "speed", v: 0.45 }];
    case "fast":
      return [{ t: "speed", v: 2.2 }];
    case "normal":
      return [{ t: "speed", v: 1 }];
    case "speed":
      return [{ t: "speed", v: Number(rest[0]) || 1 }];
    case "wait":
      return [{ t: "wait" }];
    case "page":
      return [{ t: "page" }];
    case "delete":
      return [{ t: "delete", n: Number(rest[0]) || 1 }];
    case "change": {
      const [from, to = ""] = arg.split("->").map((x) => x.trim());
      return [{ t: "change", from, to }];
    }
    case "onreturn":
      return [{ t: "onreturn", ops: parse(arg) }];
    case "onidle": {
      const m = cmd.match(/^onidle\s+([\d.]+)\s*:\s*([\s\S]*)$/i);
      return m ? [{ t: "onidle", s: Number(m[1]), ops: parse(m[2]) }] : [];
    }
    default:
      // Unknown commands are typed as written, so a typo is visible, not silent.
      return [{ t: "text", s: `{${cmd}}` }];
  }
}

export function parse(script: string): Op[] {
  const ops: Op[] = [];
  const lines = script.replace(/\r\n/g, "\n").split("\n");
  let pendingBreak = false;
  let blank = false;
  for (const line of lines) {
    if (!line.trim()) {
      if (ops.length) blank = true;
      pendingBreak = false;
      continue;
    }
    const toks = tokens(line);
    const hasText = toks.some((t) => "text" in t && t.text.trim());
    for (const tok of toks) {
      if ("cmd" in tok) {
        const cmds = command(tok.cmd);
        // A fresh page starts with no break and no paragraph.
        if (cmds.some((c) => c.t === "page")) pendingBreak = blank = false;
        ops.push(...cmds);
        continue;
      }
      if (!tok.text) continue;
      if (blank) {
        ops.push({ t: "para" });
        blank = false;
      } else if (pendingBreak) ops.push({ t: "break" });
      pendingBreak = false;
      ops.push({ t: "text", s: tok.text });
    }
    if (hasText) pendingBreak = true;
  }
  return ops;
}

/** "less than a minute", "about one minute", "about 4 minutes". */
export function sayTime(ms: number): string {
  const m = Math.round(ms / 60000);
  if (m < 1) return "less than a minute";
  const words = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  return `about ${words[m] ?? m} minute${m === 1 ? "" : "s"}`;
}

/** "not once", "once", "twice", "3 times". */
export function sayTimes(n: number): string {
  return n === 0 ? "not once" : n === 1 ? "once" : n === 2 ? "twice" : `${n} times`;
}

/** Milliseconds to wait after typing `ch`, at speed `v` (1 is normal). `r` is a random 0..1. */
export function rhythm(ch: string, next: string | undefined, v: number, r: number): number {
  let ms = 31 * (0.6 + r * 0.8);
  if (ch === "," || ch === ";" || ch === ":") ms += 140;
  else if ((ch === "." || ch === "?" || ch === "!") && (!next || next === " ")) ms += 340;
  else if (ch === "—" || ch === "–") ms += 220;
  else if (ch === " " && r > 0.96) ms += 260; // a hesitation before a word
  return ms / v;
}
