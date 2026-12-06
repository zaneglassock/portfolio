"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { drawLifespan } from "@/lib/lab/lifetable";
import { rhythm } from "@/lib/lab/typing";

/**
 * Finitude and Form. One visit; one second for each year of a life whose
 * length is drawn from a real life table and never shown. A dot grows into a
 * square (childhood) that holds the rest; a count of seconds and years fades
 * in below it; the opening words are typed out from 6 s, held, then faded; the
 * square is yours to mark until it ends; then a dark screen, typed.
 *
 * Development only: ?reset clears the one visit, ?end=30 ends at 30 s,
 * ?speed=4 runs four times faster.
 */

const KEY = "finitude-and-form:visited";
const GROWN = 1.5;
const COUNT_FROM = 5;
const COUNT_FULL = 7;
const WORDS_AT = 2.2;
/** No visit ends before this age. */
const YOUNGEST = 45;
/** After the opening is typed: hold, then fade (ms). */
const WORDS_HOLD = 8000;
const WORDS_FADE = 2000;

/** The opening is typed slowly and nearly evenly, each beat varying a little, with short stops at sentence ends (about 19 s). */
const OPENING_TYPE: Typing = { beat: () => 60 * (0.8 + Math.random() * 0.4), stop: { ".": 200, "!": 200, "?": 200, ",": 90 }, linger: 500 };
/** The ending keeps the book's human rhythm, a little slower, and lingers at each line's end (about 14 s). */
const ENDING_TYPE: Typing = { beat: (ch, next) => rhythm(ch, next, 0.58, Math.random()), linger: 400 };

/** Zane's words. */
const OPENING =
  "Every second is 1 year. At some point, this page will go dark. You will never be able to visit again. No one knows how many seconds you have.\nSure, this is all you get, but there's nothing outside of what you are given! You have life here. What will you do with it?";

/** Zane's words. */
const ENDING = "That's it.\nThere's no second visit.\nBut you were! And you are.\nThat you cannot come back is not a limit.\nIt is what makes your primary experience everything.";

type Phase = "life" | "end" | "visited";

const smooth = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, k: number) => Math.round(a + (b - a) * k);

/** The square: about three-quarters of the screen's shorter side, room left below for the count. */
function square() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const side = Math.round(Math.min(Math.min(w, h) * 0.75, h - 110, w - 32));
  return { side, cx: w / 2, cy: h / 2 - 22 };
}

/**
 * How to type: `beat` is the wait after each character (ms), `stop` adds a
 * pause after punctuation that ends a phrase, and `linger` holds the cursor at
 * the end of a line before it moves down.
 */
type Typing = { beat: (ch: string, next: string | undefined) => number; stop?: Record<string, number>; linger: number };

/**
 * The square as it was when the time ran out, as a PNG (at most 1000 px a
 * side), sent to be kept. Fire and forget: the ending never waits on it.
 */
function keep(c: HTMLCanvasElement | null, age: number, strokes: number) {
  if (!c) return;
  const { side, cx, cy } = square();
  const r = c.width / window.innerWidth;
  const size = Math.min(Math.round(side * r), 1000);
  const out = document.createElement("canvas");
  out.width = out.height = size;
  const g = out.getContext("2d");
  if (!g) return;
  g.fillStyle = "rgb(245,245,245)";
  g.fillRect(0, 0, size, size);
  g.drawImage(c, (cx - side / 2) * r, (cy - side / 2) * r, side * r, side * r, 0, 0, size, size);
  fetch("/api/lab/finitude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ png: out.toDataURL("image/png"), age: Math.round(age * 10) / 10, strokes }),
  }).catch(() => {});
}

/** Types `text` out once `go` is true. `speed` scales it (development only). Reduced motion shows it whole. */
function useTyped(text: string, go: boolean, how: Typing, speed = 1) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!go) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setN(text.length), 0);
      return () => clearTimeout(id);
    }
    let i = 0;
    let id = 0;
    const step = () => {
      i++;
      setN(i);
      if (i >= text.length) return;
      const ch = text[i - 1];
      const next = text[i];
      let ms = how.beat(ch, next);
      if (how.stop?.[ch] && (!next || next === " " || next === "\n")) ms += how.stop[ch];
      if (next === "\n") ms += how.linger;
      id = window.setTimeout(step, ms / speed);
    };
    id = window.setTimeout(step, 0);
    return () => clearTimeout(id);
  }, [text, go, how, speed]);
  return { shown: text.slice(0, n), done: n >= text.length };
}

function Typed({ text, typing }: { text: string; typing: boolean }) {
  const paras = text.split("\n");
  return (
    <div aria-hidden="true" className="space-y-4">
      {paras.map((p, i) => (
        <p key={i}>
          {p}
          {i === paras.length - 1 ? <span className={`ff-cursor ${typing ? "" : "ff-blink"}`} /> : null}
        </p>
      ))}
    </div>
  );
}

export function Finitude() {
  const [phase, setPhase] = useState<Phase | null>(null);
  const [speed, setSpeed] = useState(1);
  const [wordsOn, setWordsOn] = useState(false);
  const [wordsGone, setWordsGone] = useState(false);
  const [endOn, setEndOn] = useState(false);
  const [years, setYears] = useState(0);
  const dot = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLParagraphElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const strokes = useRef(0);

  const opening = useTyped(OPENING, wordsOn, OPENING_TYPE, speed);
  const ending = useTyped(ENDING, endOn, ENDING_TYPE);
  const dark = phase === "end" || phase === "visited";

  // Once the opening is typed, hold a moment, then let it fade.
  useEffect(() => {
    if (!opening.done || !wordsOn) return;
    const id = window.setTimeout(() => setWordsGone(true), WORDS_HOLD / speed);
    return () => clearTimeout(id);
  }, [opening.done, wordsOn, speed]);

  // One visit: remembered by this browser only. Everything starts on the first frame.
  useEffect(() => {
    const dev = process.env.NODE_ENV !== "production";
    const q = new URLSearchParams(window.location.search);
    const sp = dev ? Number(q.get("speed")) || 1 : 1;
    let raf = 0;
    let t0 = 0;
    let end = 0;
    let shownYears = -1;
    let started = false;

    const tick = (now: number) => {
      const t = ((now - t0) / 1000) * sp;
      const { side, cx, cy } = square();
      const el = dot.current;
      if (el) {
        // A point that grows into a square: ink fading to paper, corners closing in.
        const k = smooth(Math.min(t / GROWN, 1));
        const d = 6 + (side - 6) * k;
        const c = mix(17, 245, k);
        el.style.width = el.style.height = `${d}px`;
        el.style.left = `${cx - d / 2}px`;
        el.style.top = `${cy - d / 2}px`;
        el.style.borderRadius = `${(d / 2) * (1 - k) ** 2}px`;
        el.style.background = `rgb(${c},${c},${c})`;
        el.style.boxShadow = `0 0 0 1px rgba(17,17,17,${(0.22 * k ** 4).toFixed(3)})`;
      }
      const c = count.current;
      if (c) {
        c.style.top = `${cy + side / 2 + 18}px`;
        c.style.opacity = String(Math.max(0, Math.min(1, (t - COUNT_FROM) / (COUNT_FULL - COUNT_FROM))));
      }
      const y = Math.floor(t);
      if (y !== shownYears) setYears((shownYears = y));
      if (!started && t >= WORDS_AT) {
        started = true;
        setWordsOn(true);
      }
      if (t >= end) {
        keep(canvas.current, end, strokes.current);
        setPhase("end");
        window.setTimeout(() => setEndOn(true), 2200);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame((now) => {
      if (dev && q.has("reset")) localStorage.removeItem(KEY);
      if (localStorage.getItem(KEY)) {
        setPhase("visited");
        window.setTimeout(() => setEndOn(true), 500);
        return;
      }
      localStorage.setItem(KEY, new Date().toISOString().slice(0, 10));
      end = dev && q.get("end") ? Number(q.get("end")) : drawLifespan(Math.random, YOUNGEST);
      t0 = now;
      setSpeed(sp);
      setPhase("life");
      tick(now);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Size the drawing surface to the screen.
  const live = phase === "life";
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const fit = () => {
      const r = window.devicePixelRatio || 1;
      c.width = window.innerWidth * r;
      c.height = window.innerHeight * r;
      c.getContext("2d")?.scale(r, r);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [live]);

  // Marks, only inside the square.
  const mark = (e: React.PointerEvent) => {
    if (phase !== "life" || !e.buttons) return;
    const g = canvas.current?.getContext("2d");
    if (!g) return;
    const { side, cx, cy } = square();
    const p = { x: e.clientX, y: e.clientY };
    if (Math.abs(p.x - cx) > side / 2 - 1 || Math.abs(p.y - cy) > side / 2 - 1) {
      last.current = null;
      return;
    }
    if (!last.current) strokes.current++;
    g.strokeStyle = "rgba(17,17,17,.85)";
    g.lineWidth = 1.6;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo((last.current ?? p).x, (last.current ?? p).y);
    g.lineTo(p.x, p.y);
    g.stroke();
    last.current = p;
  };

  const unit = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden bg-white text-ink" style={{ touchAction: "none" }}>
      <style>{`
.ff-cursor { display: inline-block; width: 0.08em; height: 1.05em; margin-left: 1px; background: currentColor; vertical-align: -0.15em; }
.ff-blink { animation: ff-blink 1.05s steps(2, start) infinite; }
@keyframes ff-blink { to { visibility: hidden; } }
`}</style>
      <h1 className="sr-only">Finitude and Form</h1>
      {phase === "life" || phase === "end" ? (
        <>
          <div ref={dot} aria-hidden="true" className="absolute" style={{ width: 6, height: 6, borderRadius: 3, background: "#111" }} />
          <canvas
            ref={canvas}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            onPointerDown={(e) => {
              last.current = null;
              mark(e);
            }}
            onPointerMove={mark}
            onPointerUp={() => (last.current = null)}
          />
          <div className={`pointer-events-none absolute inset-x-0 top-1/2 mx-auto max-w-[34rem] -translate-y-[calc(50%+22px)] px-12 text-center text-lg leading-relaxed transition-opacity sm:text-xl ${wordsGone ? "opacity-0" : "opacity-100"}`} style={{ transitionDuration: `${WORDS_FADE}ms` }}>
            {wordsOn ? <Typed text={opening.shown} typing={!opening.done} /> : null}
            <p className="sr-only" aria-live="polite">
              {opening.done ? OPENING : ""}
            </p>
          </div>
          <p ref={count} aria-hidden="true" className="absolute inset-x-0 text-center text-sm text-ink-faint tabular-nums" style={{ opacity: 0 }}>
            {unit(years, "second")} | {unit(years, "year")}
          </p>
          {/* Draft wording: visitors are told their marks are kept. */}
          <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs text-ink-faint">What you leave in the square is saved and sent to Zane.</p>
        </>
      ) : null}

      {/* The end: a dark screen, then the words, typed. */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center bg-black px-8 transition-opacity ${dark ? "opacity-100 duration-[2000ms]" : "pointer-events-none opacity-0 duration-0"}`}>
        <div className="max-w-[34rem] text-center text-xl leading-relaxed text-white sm:text-2xl">
          {endOn ? <Typed text={ending.shown} typing={!ending.done} /> : null}
          <p className="sr-only" aria-live="polite">
            {ending.done ? ENDING : ""}
          </p>
        </div>
        <Link href="/projects" className={`mt-16 text-sm text-white/50 no-underline transition-opacity duration-[2000ms] hover:text-white/80 ${ending.done ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          Back to projects
        </Link>
      </div>
    </div>
  );
}
