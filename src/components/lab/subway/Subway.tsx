"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FEELING, closeness, cueId, cueOf, levelLabel, levels, readLabel, strangers, type CueRead, type Mood, type Stranger } from "@/lib/lab/subway";
import { MIN_RESPONSES, type Summary } from "@/lib/lab/subway-study";
import { CallBackdrop, Car, Person, PostThumb, Riders, TunnelLights, headOf, inkStyle, trainStyle } from "./Drawing";

/* ------------------------------------------------------------------ media */

function Like({ s }: { s: Stranger }) {
  const [clock, ampm] = s.likeTime.split(" ");
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-4">
      <p className="text-center leading-none">
        <span className="block text-6xl">{clock}</span>
        <span className="mt-2 block text-sm text-ink-faint">{ampm === "AM" ? "a.m." : "p.m."} · Thursday</span>
      </p>
      <div className="flex w-full max-w-xs items-center gap-3 rounded-lg border border-rule px-3 py-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-ink text-sm" aria-hidden="true">
          ♥
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex justify-between text-xs text-ink-faint">
            <span>Photos</span>
            <span>now</span>
          </span>
          <span className="block text-sm">{s.like}</span>
        </span>
        <span className="h-10 w-10 shrink-0 border border-rule" aria-hidden="true">
          <svg viewBox="0 0 40 40" className="h-full w-full">
            <path d="M2 32 L14 18 L22 26 L28 20 L38 32" fill="none" stroke="#111" strokeWidth={1} />
            <circle cx={29} cy={10} r={4} fill="none" stroke="#111" strokeWidth={1} />
          </svg>
        </span>
      </div>
    </div>
  );
}

function Profile({ s }: { s: Stranger }) {
  const p = s.profile;
  const n = (x: number) => x.toLocaleString("en-US");
  return (
    <div className="flex h-full items-center justify-center px-4">
      <div className="w-80 max-w-full border border-ink px-5 py-4">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink text-xl">{s.initial}</span>
          <div className="grid flex-1 grid-cols-3 text-center text-sm">
            {(
              [
                [p.stats.posts, "posts"],
                [p.stats.followers, "followers"],
                [p.stats.following, "following"],
              ] as const
            ).map(([v, l]) => (
              <span key={l}>
                <span className="block">{n(v)}</span>
                <span className="text-xs text-ink-faint">{l}</span>
              </span>
            ))}
          </div>
        </div>
        <p className="mt-3">{s.handle}</p>
        <p className="text-sm text-ink-muted">{p.bio || <span className="text-ink-faint">No bio.</span>}</p>
        <p className="text-xs text-ink-faint">Joined {p.since}</p>
        {p.posts.length ? (
          <>
            <div className="mt-3 grid grid-cols-3 gap-1 border-t border-rule pt-3">
              {p.posts.map((post) => (
                <span key={post.text} className="aspect-square border border-rule p-1">
                  <PostThumb kind={post.img} />
                </span>
              ))}
            </div>
            <ul className="mt-2 space-y-1 text-sm">
              {p.posts.map((post) => (
                <li key={post.text}>
                  {post.text}{" "}
                  <span className="text-ink-faint">
                    · {post.when} · ♥ {post.likes}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-3 border-t border-rule pt-6 pb-4 text-center text-sm text-ink-faint">No posts yet.</p>
        )}
      </div>
    </div>
  );
}

/** A message thread. Timing is part of the channel: seen, typing, stopping, typing again. */
function Messages({ s, onDone }: { s: Stranger; onDone: () => void }) {
  const [shown, setShown] = useState(1);
  const [typing, setTyping] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const at: [number, () => void][] = [];
    let t = 0.5;
    s.text.forEach((m, i) => {
      if (i === 0) return;
      if (m.from === "you") {
        t += 0.6;
        at.push([t, () => setShown(i + 1)]);
        return;
      }
      if (i === 1) {
        at.push([t, () => setSeen(true)]);
        t += 0.8;
      }
      const r = m.restarts ?? 0;
      const seg = m.delay / (r + 1);
      for (let k = 0; k <= r; k++) {
        at.push([t, () => setTyping(true)]);
        t += seg;
        if (k < r) {
          at.push([t, () => setTyping(false)]);
          t += 1;
        }
      }
      at.push([
        t,
        () => {
          setTyping(false);
          setShown(i + 1);
        },
      ]);
      t += 0.3;
    });
    at.push([t + 0.2, onDone]);
    const ids = at.map(([sec, f]) => window.setTimeout(f, sec * 1000));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [s, onDone]);
  const lastYou = s.text.slice(0, shown).map((m) => m.from).lastIndexOf("you");
  return (
    <div className="mx-auto flex h-full w-full max-w-md flex-col px-4">
      <div className="flex items-center gap-3 border-b border-rule pb-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink text-sm">{s.initial}</span>
        <span>
          <span className="block leading-tight">{s.handle}</span>
          <span className="text-xs text-ink-faint">{typing ? "typing…" : s.chat.status}</span>
        </span>
      </div>
      <p className="mt-3 text-center text-xs text-ink-faint">{s.chat.when}</p>
      <div className="flex flex-1 flex-col justify-center gap-2">
        {s.text.slice(0, shown).map((m, i) => (
          <div key={i} className={m.from === "you" ? "self-end text-right" : "self-start"}>
            <p className={`max-w-[18rem] rounded-2xl border px-3 py-2 text-left ${m.from === "you" ? "border-rule text-ink-muted" : "border-ink"}`}>{m.text}</p>
            {i === lastYou && seen && shown === i + 1 ? <span className="pr-2 text-xs text-ink-faint">Seen</span> : null}
          </div>
        ))}
        {typing ? (
          <p className="self-start rounded-2xl border border-rule px-3 py-1 text-ink-faint" aria-label={`${s.name} is typing`}>
            • • •
          </p>
        ) : null}
      </div>
    </div>
  );
}

/** A call: it rings, it connects, the clock runs, a voice line moves when they speak. */
function Call({ s, onDone }: { s: Stranger; onDone: () => void }) {
  const [connected, setConnected] = useState(false);
  const [shown, setShown] = useState(0);
  const [t, setT] = useState(0);
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    const id = window.setTimeout(() => setConnected(true), 2200);
    return () => window.clearTimeout(id);
  }, []);
  useEffect(() => {
    const id = window.setInterval(() => setT((x) => x + 1), 80);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    if (!connected) return;
    const id = window.setInterval(() => setSecs((x) => x + 1), 1000);
    return () => window.clearInterval(id);
  }, [connected]);
  useEffect(() => {
    if (!connected) return;
    if (shown >= s.phone.length) return onDone();
    const line = s.phone[shown];
    const id = window.setTimeout(() => setShown((n) => n + 1), shown === 0 ? 300 : 1300 + (s.phone[shown - 1]?.pause ?? 0) * 1000 + line.text.length * 15);
    return () => window.clearTimeout(id);
  }, [shown, s, onDone, connected]);
  const speaking = connected && shown > 0 && shown <= s.phone.length && !s.phone[shown - 1].note;
  const pts = Array.from({ length: 60 }, (_, i) => {
    const amp = speaking ? 9 * Math.abs(Math.sin(i * 0.9 + t * 0.7) * Math.sin(i * 0.31 + t * 0.23)) : 0.4;
    return `${i * 5},${20 + (i % 2 ? amp : -amp)}`;
  }).join(" ");
  return (
    <div className="mx-auto flex h-full w-full max-w-md flex-col items-center justify-center gap-3 px-4">
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-ink text-xl">
        {s.initial || "·"}
        {!connected ? <span className="absolute inset-0 animate-ping rounded-full border border-ink-faint" aria-hidden="true" /> : null}
      </span>
      <p className="text-center leading-tight">
        {s.name}
        <span className="block text-sm text-ink-faint">{connected ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}` : "Calling…"}</span>
      </p>
      <svg viewBox="0 0 295 40" className="w-full" aria-hidden="true">
        <polyline points={pts} fill="none" stroke="#111" strokeWidth={1.2} strokeLinejoin="round" />
      </svg>
      <div className="min-h-[7rem] w-full space-y-1.5">
        {s.phone.slice(0, shown).map((l, i) => (
          <p key={i} className={l.note ? "text-sm text-ink-faint italic" : ""}>
            {l.text}
          </p>
        ))}
      </div>
      <div className="flex gap-6 text-xs text-ink-faint" aria-hidden="true">
        {["mute", "speaker", "end"].map((b) => (
          <span key={b} className="flex flex-col items-center gap-1">
            <span className={`h-8 w-8 rounded-full border ${b === "end" ? "border-ink bg-ink" : "border-ink"}`} />
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}

/** A video call: their room behind them, your face in the corner, their face changing as they talk. */
function Video({ s }: { s: Stranger }) {
  const [alt, setAlt] = useState(false);
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setSecs((x) => x + 1), 1000);
    let flip: number;
    const loop = (a: boolean) => {
      flip = window.setTimeout(() => {
        setAlt(!a);
        loop(!a);
      }, a ? 1100 : 2600);
    };
    loop(false);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(flip);
    };
  }, []);
  const { hx, hy } = headOf(s.figure);
  const person = s.video.close ? `translate(60 62) scale(1.8) translate(${-hx} ${-hy})` : `translate(${60 - hx} ${36 - hy})`;
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-4">
      <div className="relative w-full max-w-sm overflow-hidden rounded-md border border-ink">
        <svg viewBox="0 0 120 80" className="ink block w-full bg-paper" aria-hidden="true">
          <g transform="scale(0.3)">
            <CallBackdrop kind={s.video.backdrop} />
          </g>
          <g className="bob-head">
            <g transform={person}>
              <Person figure={s.figure} face={alt ? s.video.alt : s.video.face} />
            </g>
          </g>
          {/* You, in the corner */}
          <g>
            <rect x={92} y={56} width={24} height={20} rx={1.5} fill="#fff" stroke="#111" strokeWidth={0.6} />
            <circle cx={104} cy={64} r={3.6} fill="none" stroke="#999" strokeWidth={0.6} />
            <path d="M97 76 Q 104 68 111 76" fill="none" stroke="#999" strokeWidth={0.6} />
          </g>
        </svg>
        <span className="absolute top-1.5 left-2 text-xs text-ink-faint">
          {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
        </span>
      </div>
      <p className="max-w-sm text-center text-ink-muted italic">{s.video.caption}</p>
    </div>
  );
}

/** The train: the whole person, and time. The car sways, the tunnel goes by, small moments pass. */
function Train({ s, onDone }: { s: Stranger; onDone: () => void }) {
  const [m, setM] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setM((x) => Math.min(x + 1, s.moments.length - 1)), 3600);
    return () => window.clearInterval(id);
  }, [s]);
  useEffect(() => {
    if (m === s.moments.length - 1) onDone();
  }, [m, s, onDone]);
  const moment = s.moments[m];
  const stops = ["Next stop: Grand Av", "Next stop: Fulton St", "Next stop: Bergen St"];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2">
      <style>{trainStyle}</style>
      <p className="text-xs text-ink-faint" aria-hidden="true">
        {stops[Math.min(Math.floor(m / 2), stops.length - 1)]}
      </p>
      <svg viewBox="0 0 400 240" className="ink block w-full max-w-xl" aria-hidden="true">
        <g className="sway">
          {[30, 150, 270].map((x) => (
            <TunnelLights key={x} x={x} id={`tl-${x}`} />
          ))}
          <Car />
          <Riders />
          <g transform="translate(200 172)">
            <Person figure={s.figure} face={moment.face} />
          </g>
        </g>
      </svg>
      <p aria-live="polite" className="min-h-[3rem] max-w-md px-4 text-center text-ink-muted italic">
        {moment.caption}
      </p>
    </div>
  );
}

/** `onDone` fires once everything the medium has to show has been shown. */
function Medium({ s, level, onDone }: { s: Stranger; level: number; onDone: () => void }) {
  const l = levels[level];
  const still = l === "like" || l === "profile" || l === "video";
  useEffect(() => {
    if (still) onDone();
  }, [still, onDone]);
  if (l === "like") return <Like s={s} />;
  if (l === "profile") return <Profile s={s} />;
  if (l === "text") return <Messages s={s} onDone={onDone} />;
  if (l === "phone") return <Call s={s} onDone={onDone} />;
  if (l === "video") return <Video s={s} />;
  return <Train s={s} onDone={onDone} />;
}

/* --------------------------------------------------------------- guessing */

const toPct = (v: number) => ((v + 1) / 2) * 100;

/** The guessing square: low to bright across, calm to tense up. */
function Square({
  guesses,
  current,
  onGuess,
  truth,
}: {
  guesses: (Mood | undefined)[];
  current?: Mood;
  onGuess?: (m: Mood) => void;
  truth?: Mood;
}) {
  const box = useRef<HTMLDivElement>(null);
  const pick = (e: React.MouseEvent) => {
    if (!onGuess || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = 1 - ((e.clientY - r.top) / r.height) * 2;
    onGuess({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
  };
  const key = (e: React.KeyboardEvent) => {
    if (!onGuess) return;
    const m = current ?? { x: 0, y: 0 };
    const d = 0.1;
    const next =
      e.key === "ArrowLeft" ? { ...m, x: m.x - d } : e.key === "ArrowRight" ? { ...m, x: m.x + d } : e.key === "ArrowUp" ? { ...m, y: m.y + d } : e.key === "ArrowDown" ? { ...m, y: m.y - d } : null;
    if (!next) return;
    e.preventDefault();
    onGuess({ x: Math.max(-1, Math.min(1, next.x)), y: Math.max(-1, Math.min(1, next.y)) });
  };
  const path = guesses.filter((g): g is Mood => !!g);
  return (
    <div className="mx-auto w-56">
      <p className="text-center text-sm text-ink-faint">Tense</p>
      <div className="flex items-center gap-2">
        <span className="w-10 text-right text-sm text-ink-faint">Low</span>
        <div
          ref={box}
          role={onGuess ? "application" : "img"}
          tabIndex={onGuess ? 0 : -1}
          aria-label={onGuess ? "How are they? Click, or use the arrow keys: left low, right bright, up tense, down calm." : "Your guesses and how they really were"}
          onClick={pick}
          onKeyDown={key}
          className={`relative aspect-square flex-1 border border-ink ${onGuess ? "cursor-crosshair" : ""} focus:outline-2 focus:outline-accent`}
        >
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <line x1={50} y1={0} x2={50} y2={100} stroke="#ddd" strokeWidth={0.5} />
            <line x1={0} y1={50} x2={100} y2={50} stroke="#ddd" strokeWidth={0.5} />
            {path.length > 1 ? (
              <polyline points={path.map((g) => `${toPct(g.x)},${100 - toPct(g.y)}`).join(" ")} fill="none" stroke="#999" strokeWidth={0.7} strokeDasharray="2 1.5" />
            ) : null}
            {guesses.map((g, i) =>
              g && g !== current ? (
                <g key={i}>
                  <circle cx={toPct(g.x)} cy={100 - toPct(g.y)} r={2.6} fill="#fff" stroke="#999" strokeWidth={0.6} />
                  <text x={toPct(g.x)} y={100 - toPct(g.y) + 1.3} fontSize={3.4} textAnchor="middle" fill="#666">
                    {i + 1}
                  </text>
                </g>
              ) : null,
            )}
            {current ? <circle cx={toPct(current.x)} cy={100 - toPct(current.y)} r={3.2} fill="#1a0dab" /> : null}
            {truth ? (
              <g>
                <circle cx={toPct(truth.x)} cy={100 - toPct(truth.y)} r={4.5} fill="#111" />
                <circle cx={toPct(truth.x)} cy={100 - toPct(truth.y)} r={8} fill="none" stroke="#111" strokeWidth={0.6} />
              </g>
            ) : null}
          </svg>
        </div>
        <span className="w-10 text-sm text-ink-faint">Bright</span>
      </div>
      <p className="text-center text-sm text-ink-faint">Calm</p>
    </div>
  );
}

/* ------------------------------------------------------------------- cues */

/** After the guess: which one thing did you go by? */
function CuePicker({ s, level, value, onPick }: { s: Stranger; level: number; value?: string; onPick: (id: string) => void }) {
  const options = [...s.cues[levels[level]].map((c, i) => ({ id: cueId(level, i), label: c.label })), { id: FEELING, label: "Just a feeling" }];
  return (
    <fieldset className="space-y-1.5">
      <legend className="mb-2 text-center">What told you most?</legend>
      {options.map((o) => (
        <label
          key={o.id}
          className={`block cursor-pointer border px-3 py-1.5 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${value === o.id ? "border-ink bg-ink text-paper" : "border-rule hover:border-ink"}`}
        >
          <input type="radio" name={`cue-${level}`} value={o.id} checked={value === o.id} onChange={() => onPick(o.id)} className="sr-only" />
          {o.label}
        </label>
      ))}
    </fieldset>
  );
}

/** "the 😅 pointed the right way", or what a feeling was worth. */
function CueLine({ s, id }: { s: Stranger; id?: string }) {
  const c = cueOf(s, id);
  if (!c) return <span className="text-ink-faint">You went by a feeling.</span>;
  return (
    <span className={c.read === "false" ? "text-ink" : "text-ink-muted"}>
      You went by {c.label.startsWith("“") ? c.label : c.label.charAt(0).toLowerCase() + c.label.slice(1)}; it {readLabel[c.read]}.
    </span>
  );
}

/** A person, offered as all you know of them yet: a like, and when it came. */
function LikeButton({ s, onClick }: { s: Stranger; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Meet the person whose like came at ${s.likeTime}`}
      className="group flex flex-col items-center gap-1 border border-ink px-4 py-3 hover:bg-ink hover:text-paper"
    >
      <span className="text-2xl text-[#d62828] group-hover:text-paper" aria-hidden="true">
        ♥
      </span>
      <span>A like at {s.likeTime}</span>
    </button>
  );
}

/* ------------------------------------------------------------------- game */

type Phase = "intro" | "play" | "reveal" | "end";

export function Subway() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [si, setSi] = useState(0);
  /** The people met so far, in the order the player chose them. */
  const [met, setMet] = useState<number[]>([]);
  const meet = (i: number) => {
    setSi(i);
    setMet((m) => [...m, i]);
    setLevel(0);
    setPhase("play");
  };
  const [level, setLevel] = useState(0);
  const [guesses, setGuesses] = useState<(Mood | undefined)[][]>(strangers.map(() => []));
  const [cues, setCues] = useState<(string | undefined)[][]>(strangers.map(() => []));
  const [consent, setConsent] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  // Which screen ("si-level") has finished playing; cues wait for it, so none gives away what's still to come.
  const [doneAt, setDoneAt] = useState("");
  const screen = `${si}-${level}`;
  const onDone = useCallback(() => setDoneAt(screen), [screen]);
  useEffect(() => {
    if (phase === "play") startedAt.current = performance.now();
  }, [phase, screen]);
  // An event's timeStamp is on the same clock as performance.now().
  const advance = (e: React.MouseEvent) => {
    const took = (e.timeStamp - startedAt.current) / 1000;
    setSeconds((t) => setAt(t, took));
    if (level + 1 < levels.length) setLevel(level + 1);
    else setPhase("reveal");
  };
  const sent = useRef(new Set<number>());
  // Seconds spent on each screen, kept only in this page: the ending compares fast reads with slow ones.
  const [seconds, setSeconds] = useState<number[][]>(strangers.map(() => []));
  const startedAt = useRef(0);
  const s = strangers[si];
  const mine = guesses[si];
  const myCues = cues[si];
  const current = mine[level];

  const setAt = <T,>(rows: T[][], v: T) => rows.map((row, i) => (i === si ? Object.assign([...row], { [level]: v }) : row));
  const guess = (m: Mood) => setGuesses((g) => setAt(g, m));
  const pickCue = (id: string) => setCues((c) => setAt(c, id));

  // At each reveal: add this response if the player agreed (once), then read the aggregate.
  useEffect(() => {
    if (phase !== "reveal") return;
    let live = true;
    const send =
      consent && !sent.current.has(si)
        ? fetch("/api/lab/subway", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ stranger: s.name, guesses: levels.map((_, l) => ({ ...mine[l]!, cue: myCues[l] ?? FEELING })) }),
          })
            .then(() => sent.current.add(si))
            .catch(() => undefined)
        : Promise.resolve();
    send
      .then(() => fetch("/api/lab/subway"))
      .then((r) => (r.ok ? r.json() : null))
      .then((j: Summary | null) => live && setSummary(j))
      .catch(() => undefined);
    return () => {
      live = false;
    };
    // Only when a reveal opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, si]);

  if (phase === "intro") {
    return (
      <div className="measure space-y-6">
        <style>{inkStyle}</style>
        <svg viewBox="0 0 400 240" className="ink block w-full" aria-hidden="true">
          <Car />
          <g transform="translate(200 172)">
            <Person figure={{ slump: 0.3, hold: "book" }} face={{ eyes: "down", mouth: "flat" }} />
          </g>
        </svg>
        <p className="text-lg leading-relaxed">
          Three people. You&apos;ll meet each of them six ways: through a like, a profile, a message, a call, a video call, and
          finally across from them on the train. Each time, guess how they are, and say what told you.
        </p>
        <label className="flex items-start gap-3 text-ink-muted">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1.5" />
          <span>
            Add my guesses to a small study of how people read each other through different media. Only the guesses and the
            cues you pick are kept, with the date. Nothing that identifies you.
          </span>
        </label>
        <fieldset className="space-y-3">
          <legend className="text-lg">Each of them liked your photo. Choose one to meet; you can meet the others after.</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {strangers.map((st, i) => (
              <LikeButton key={st.name} s={st} onClick={() => meet(i)} />
            ))}
          </div>
        </fieldset>
      </div>
    );
  }

  if (phase === "end") {
    return (
      <div className="measure space-y-6">
        <h2 className="text-3xl">And you?</h2>
        <p className="text-lg leading-relaxed">
          On the train, they could see how you sat, where your eyes went, what you were reading, how your face changed in the
          tunnel. Through a like, this is all they had of you:
        </p>
        <p className="text-center text-5xl text-[#d62828]" aria-label="a heart">
          ♥
        </p>
        <CueTally cues={cues} met={met} />
        <ul className="space-y-2 border-t border-rule pt-4">
          {met.map((i) => {
            const st = strangers[i];
            const best = guesses[i].reduce((b, g, l) => (g && closeness(g, st.truth) > closeness(guesses[i][b] ?? { x: 9, y: 9 }, st.truth) ? l : b), 0);
            return (
              <li key={st.name}>
                <span>{st.name}</span> <span className="text-ink-muted">· you read {st.name === "Theo" ? "him" : "her"} best {throughLabel[levels[best]]}</span>
              </li>
            );
          })}
        </ul>
        <p className="text-lg leading-relaxed">Every form lets a different person through. None of them lets through all of us.</p>
        <Friction seconds={seconds} guesses={guesses} met={met} />
        <p className="text-sm text-ink-faint">Ana, Theo, and Rosa are invented.</p>
        <button
          type="button"
          onClick={() => {
            setGuesses(strangers.map(() => []));
            setCues(strangers.map(() => []));
            setSeconds(strangers.map(() => []));
            sent.current.clear();
            setMet([]);
            setSi(0);
            setLevel(0);
            setPhase("intro");
          }}
          className="border border-ink px-6 py-3 hover:bg-ink hover:text-paper"
        >
          Start over
        </button>
      </div>
    );
  }

  if (phase === "reveal") {
    const scores = levels.map((_, l) => (mine[l] ? closeness(mine[l]!, s.truth) : 0));
    const others = summary?.[s.name];
    return (
      <div className="space-y-8">
        <div className="measure">
          <p className="eyebrow">
            Person {met.length} of {strangers.length}
          </p>
          <h2 className="mt-2 text-3xl">How {s.name} actually is</h2>
          <p className="mt-3 text-lg leading-relaxed">{s.truth.story}</p>
        </div>
        <div className="grid items-start gap-8 sm:grid-cols-[16rem_1fr]">
          <Square guesses={mine} truth={s.truth} />
          <div>
            <p className="eyebrow">How close each medium let you get{others?.levels ? ", and everyone else" : ""}</p>
            <ul className="mt-3 space-y-3">
              {levels.map((l, i) => {
                const o = others?.levels?.[i];
                return (
                  <li key={l} className="grid grid-cols-[7.5rem_1fr] gap-x-3 gap-y-1 text-sm">
                    <span className="text-ink-muted">
                      {i + 1}. {levelLabel[l]}
                    </span>
                    <span className="mt-1.5 h-2 border border-ink" title={`You: ${Math.round(scores[i] * 100)}%`}>
                      <span className="block h-full bg-ink" style={{ width: `${Math.round(scores[i] * 100)}%` }} />
                    </span>
                    {o ? (
                      <>
                        <span className="text-ink-faint">everyone</span>
                        <span className="mt-1.5 h-1 bg-rule" title={`Everyone: ${Math.round(o.closeness * 100)}%`}>
                          <span className="block h-full bg-ink-faint" style={{ width: `${Math.round(o.closeness * 100)}%` }} />
                        </span>
                      </>
                    ) : null}
                    <span className="col-start-2">
                      <CueLine s={s} id={myCues[i]} />
                      {o ? (
                        <span className="text-ink-faint">
                          {" "}
                          Most often chosen ({Math.round(o.topCueShare * 100)}%): {o.topCue === FEELING ? "just a feeling" : (cueOf(s, o.topCue)?.label ?? "something else")}.
                        </span>
                      ) : null}
                    </span>
                  </li>
                );
              })}
            </ul>
            {others && !others.levels ? (
              <p className="mt-4 text-sm text-ink-faint">
                How others read {s.name} appears here once {MIN_RESPONSES} people have taken part ({others.n} so far).
              </p>
            ) : null}
            <p className="mt-5">
              <span className="text-ink-faint">What carried the truth:</span> {s.truth.carried}
            </p>
          </div>
        </div>
        <div className="space-y-3">
          {met.length < strangers.length ? <p className="text-lg">Meet someone else, or finish here.</p> : null}
          <div className="grid gap-3 sm:grid-cols-4">
            {strangers.map((st, i) => (met.includes(i) ? null : <LikeButton key={st.name} s={st} onClick={() => meet(i)} />))}
            <button type="button" onClick={() => setPhase("end")} className="border border-ink px-6 py-3 hover:bg-ink hover:text-paper">
              Finish
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <style>{inkStyle}</style>
      {/* The dial: which medium you're meeting them through */}
      <ol className="flex flex-wrap gap-x-4 gap-y-1 text-sm" aria-label="Media, from least to most">
        {levels.map((l, i) => (
          <li key={l} aria-current={i === level ? "step" : undefined} className={i === level ? "text-ink underline underline-offset-4" : i < level ? "text-ink-muted" : "text-ink-faint"}>
            {levelLabel[l]}
          </li>
        ))}
      </ol>

      <div className="grid items-center gap-8 sm:grid-cols-[1fr_16rem]">
        <div key={`${si}-${level}`} className="flex min-h-[20rem] flex-col border border-ink py-6">
          <Medium s={s} level={level} onDone={onDone} />
        </div>
        <div className="space-y-4">
          <p className="text-center">How is {level === 0 ? "this person" : s.name}?</p>
          <Square guesses={mine} current={current} onGuess={guess} />
          {current && doneAt === screen ? <CuePicker s={s} level={level} value={myCues[level]} onPick={pickCue} /> : null}
          {current && doneAt !== screen ? <p className="text-center text-sm text-ink-faint italic">Keep watching…</p> : null}
          <button
            type="button"
            disabled={!current || !myCues[level]}
            onClick={advance}
            className="w-full border border-ink px-4 py-2.5 hover:bg-ink hover:text-paper disabled:opacity-40"
          >
            {level + 1 < levels.length ? `Next: ${levelLabel[levels[level + 1]].toLowerCase()}` : `See how ${s.name} is`}
          </button>
        </div>
      </div>
    </div>
  );
}

const throughLabel: Record<(typeof levels)[number], string> = {
  like: "through a like",
  profile: "through a profile",
  text: "through a message",
  phone: "on a call",
  video: "on a video call",
  train: "on the train",
};

const shortLabel: Record<(typeof levels)[number], string> = { like: "like", profile: "profile", text: "message", phone: "call", video: "video call", train: "train" };

/** Across the people met: how often what you went by was worth trusting. */
function CueTally({ cues, met }: { cues: (string | undefined)[][]; met: number[] }) {
  const counts: Record<CueRead | "feeling", number> = { true: 0, false: 0, empty: 0, feeling: 0 };
  const misledAt = new Map<number, number>();
  met.forEach((i) =>
    levels.forEach((_, l) => {
      const st = strangers[i];
      const c = cueOf(st, cues[i][l]);
      if (!c) counts.feeling += 1;
      else {
        counts[c.read] += 1;
        if (c.read === "false") misledAt.set(l, (misledAt.get(l) ?? 0) + 1);
      }
    }),
  );
  const total = met.length * levels.length;
  const worst = [...misledAt].sort((a, b) => b[1] - a[1] || b[0] - a[0])[0];
  return (
    <p className="text-lg leading-relaxed">
      Of the {total} things you went by, {counts.true} pointed the right way, {counts.false} the wrong way, and {counts.empty} said
      nothing at all{counts.feeling ? `; ${counts.feeling} times it was just a feeling` : ""}.
      {worst ? ` The ${shortLabel[levels[worst[0]]]} misled you most.` : ""}
    </p>
  );
}

/**
 * Draft ending (needs Zane's approval): the player's own fast reads against
 * their slow ones, then the open question. Media made to save effort also
 * train how we read people.
 */
function Friction({ seconds, guesses, met }: { seconds: number[][]; guesses: (Mood | undefined)[][]; met: number[] }) {
  const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length);
  const time = (l: number) => mean(met.map((i) => seconds[i][l] ?? 0));
  const near = (l: number) => mean(met.map((i) => (guesses[i][l] ? closeness(guesses[i][l]!, strangers[i].truth) : 0)));
  const first = 0;
  const last = levels.length - 1;
  const fast = Math.max(1, Math.round(time(first)));
  const slow = Math.max(1, Math.round(time(last)));
  const truer = near(last) > near(first) + 0.03 ? "and on the whole it took you closer" : near(last) < near(first) - 0.03 ? "and on the whole it didn't take you closer" : "and it took you about as close";
  return (
    <div className="space-y-4 border-t border-rule pt-6">
      <p className="text-lg leading-relaxed">
        You spent about {fast} {fast === 1 ? "second" : "seconds"} on each like. The train held you for about {slow},{" "}
        {truer}.
      </p>
      <p className="text-lg leading-relaxed">
        Each of these was made for a purpose: to stay in touch, to save time, to skip the awkward pause. Used every day, they
        also teach us how to read people: quickly, from a few cues, without waiting. The train made you wait. The question
        &ldquo;what told you?&rdquo; made you name your evidence, the way a good teacher asks how you know.
      </p>
      <p className="text-2xl">When does friction feel good?</p>
    </div>
  );
}
