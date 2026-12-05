"use client";

import { useEffect, useRef, useState } from "react";
import { compact, layerIds, liveComments, pings, posts, surprises, type Layers } from "@/lib/lab/phone";
import { Scene, sceneStyle } from "./Scenes";
import * as snd from "./sound";

/**
 * The invented app. Each layer in `on` adds one attention feature; with all of
 * them off, the phone turns into a page: white, still, finite, in Times.
 */

const phoneStyle = `
${sceneStyle}
.ph-toast { animation: ph-toast 3.2s ease forwards; }
@keyframes ph-toast { 0% { transform: translateY(-130%); } 10%, 85% { transform: translateY(0); } 100% { transform: translateY(-130%); } }
.ph-burst { animation: ph-burst .9s ease-out forwards; }
@keyframes ph-burst { from { transform: translate(-50%, -50%) scale(.4); opacity: 1; } to { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1.3); opacity: 0; } }
.ph-pop { animation: ph-pop 1.7s ease forwards; }
@keyframes ph-pop { 0% { transform: translate(-50%, -50%) scale(.2); opacity: 0; } 15% { transform: translate(-50%, -50%) scale(1.15); opacity: 1; } 25%, 80% { transform: translate(-50%, -50%) scale(1); opacity: 1; } 100% { transform: translate(-50%, -50%) scale(.9); opacity: 0; } }
.ph-badge { animation: ph-badge .4s ease; }
@keyframes ph-badge { 50% { transform: scale(1.5); } }
.ph-feed { scrollbar-width: none; }
.ph-float { animation: ph-float 3.6s ease-out forwards; }
@keyframes ph-float { 0% { transform: translateY(14px); opacity: 0; } 12% { transform: translateY(0); opacity: 1; } 75% { opacity: 1; } 100% { transform: translateY(-40px); opacity: 0; } }
.ph-prog { animation: ph-prog calc(var(--spd) * 9s) linear infinite; transform-origin: left; }
@keyframes ph-prog { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.ph-disc { animation: sc-spin calc(var(--spd) * 4s) linear infinite; }
.paused .ph-prog, .paused .ph-disc { animation-play-state: paused; }
.ph-feed::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) { .ph-burst, .ph-pop, .ph-badge { animation: none; } .ph-toast { animation: none; } }
`;

const SANS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

type Burst = { id: number; x: number; y: number; dx: number; dy: number; glyph: string };
type Toast = { id: number; text: string };

let uid = 0;
const nextId = () => ++uid;
/** Randomness lives out here, outside render: pings, bursts and rewards are meant to be unpredictable. */
const rnd = (): number => Math.random();
const pick = <T,>(xs: readonly T[]) => xs[Math.floor(rnd() * xs.length)];

/** The feed in the order it was posted: what you get without the algorithm. */
const base = posts.map((_, k) => k);

export function Phone({ on, feedKey, onView }: { on: Layers; feedKey: string; onView?: (i: number) => void }) {
  const plain = layerIds.every((id) => !on[id]);
  const feed = useRef<HTMLDivElement>(null);
  /** Which post goes where. The algorithm reorders what you haven't seen yet. */
  const [order, setOrder] = useState<number[]>(base);
  /** Milliseconds spent on each kind of video, plus a bonus for each like: what the algorithm learns from. */
  const dwell = useRef<Record<string, number>>({});
  const [dwellSnap, setDwellSnap] = useState<Record<string, number>>({});
  const viewStart = useRef(0);
  const [audio, setAudio] = useState(false);
  const lastTap = useRef({ t: 0, i: -1 });
  const soundOn = useRef(on.sound);
  useEffect(() => {
    soundOn.current = on.sound;
  }, [on.sound]);
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [playing, setPlaying] = useState<Set<number>>(new Set());
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [inbox, setInbox] = useState(3);
  const [pop, setPop] = useState<{ id: number; text: string } | null>(null);
  const [floats, setFloats] = useState<{ id: number; text: string; who: string }[]>([]);
  const indexRef = useRef(0);
  useEffect(() => {
    indexRef.current = index;
  }, [index]);
  const seen = useRef(new Set<number>());
  const lang = useRef(on.language);
  useEffect(() => {
    lang.current = on.language;
  }, [on.language]);

  // A new stage starts from the top of the same feed.
  useEffect(() => {
    feed.current?.scrollTo({ top: 0 });
    seen.current = new Set([0]);
    // Resetting view state when the stage changes is the point of this effect.
    /* eslint-disable react-hooks/set-state-in-effect */
    setIndex(0);
    setOrder(base);
    setPlaying(new Set());
    /* eslint-enable react-hooks/set-state-in-effect */
    onView?.(0);
    // onView is stable enough for this; only a new stage should reset.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedKey]);

  // Pings arrive on the app's schedule, at uneven intervals.
  useEffect(() => {
    if (!on.pings) return;
    let t: number;
    const schedule = () => {
      t = window.setTimeout(
        () => {
          const list = lang.current ? pings.pushy : pings.plain;
          const id = nextId();
          setToasts((ts) => [...ts.slice(-1), { id, text: pick(list) }]);
          setInbox((n) => n + 1 + Math.floor(rnd() * 3));
          if (soundOn.current) {
            snd.chime();
            snd.buzz(30);
          }
          window.setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== id)), 3300);
          schedule();
        },
        3500 + rnd() * 7500,
      );
    };
    schedule();
    return () => window.clearTimeout(t);
  }, [on.pings]);

  // Other people's comments float up over the video, while pings are on.
  useEffect(() => {
    if (!on.pings || plain) return;
    const names = ["lu.na", "dev_k", "mar1a", "j.oh", "sam_r", "tt", "noor"];
    const id = window.setInterval(() => {
      const p = posts[indexRef.current % posts.length];
      const fid = nextId();
      setFloats((f) => [...f.slice(-2), { id: fid, text: pick(liveComments[p.scene]), who: pick(names) }]);
      window.setTimeout(() => setFloats((f) => f.filter((x) => x.id !== fid)), 3700);
    }, 2300);
    return () => window.clearInterval(id);
  }, [on.pings, plain]);

  const surprise = () => {
    const list = on.language ? surprises.pushy : surprises.plain;
    setPop({ id: nextId(), text: pick(list) });
    if (on.sound) {
      snd.sparkle();
      snd.buzz([20, 40, 20]);
    }
  };

  // The beat plays under whatever is playing, while there's sound.
  const playingNow = !plain && (on.autoplay || playing.has(index));
  useEffect(() => {
    if (on.sound && audio && playingNow) snd.startBeat();
    else snd.stopBeat();
  }, [on.sound, audio, playingNow]);
  useEffect(() => {
    const vis = () => document.hidden && snd.stopBeat();
    document.addEventListener("visibilitychange", vis);
    return () => {
      document.removeEventListener("visibilitychange", vis);
      snd.stopBeat();
    };
  }, []);

  const score = (k: number) => dwell.current[posts[k].scene] ?? 0;
  const byScore = (xs: number[]) => [...xs].sort((a, b) => score(b) - score(a));
  /** Twelve more posts. With the algorithm, mostly more of what held you. */
  const batch = (): number[] => {
    const ranked = byScore(base);
    const total = Object.values(dwell.current).reduce((a, b) => a + b, 0);
    if (!on.algorithm || total < 3000) return base;
    const [r0, r1, r2, r3, r4, r5] = ranked;
    return [r0, r1, r0, r2, r1, r0, r3, r0, r4, r1, r5, r0];
  };

  // Switching the algorithm or the endless feed rebuilds what's still to come.
  useEffect(() => {
    setOrder((o) => {
      if (!on.endless) return on.algorithm ? byScore(base) : base;
      const kept = o.slice(0, indexRef.current + 1);
      const need = Math.max(o.length, posts.length) - kept.length;
      if (on.algorithm) return [...kept, ...byScore(o.slice(kept.length))];
      const rest: number[] = [];
      let k = (kept[kept.length - 1] + 1) % posts.length;
      while (rest.length < need) {
        rest.push(k);
        k = (k + 1) % posts.length;
      }
      return [...kept, ...rest];
    });
    // Only these switches should rebuild the order.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on.algorithm, on.endless]);
  useEffect(() => {
    if (!pop) return;
    const t = window.setTimeout(() => setPop(null), 1700);
    return () => window.clearTimeout(t);
  }, [pop]);

  const onScroll = (e: React.UIEvent) => {
    const el = feed.current;
    if (!el) return;
    const i = Math.round(el.scrollTop / el.clientHeight);
    if (i === index) return;
    // How long the last video held you: the signal a ranked feed learns from.
    const kind = posts[order[index] ?? 0].scene;
    if (viewStart.current) dwell.current[kind] = (dwell.current[kind] ?? 0) + Math.min(e.timeStamp - viewStart.current, 30000);
    viewStart.current = e.timeStamp;
    setDwellSnap({ ...dwell.current });
    if (on.algorithm) setOrder((o) => [...o.slice(0, i + 2), ...byScore(o.slice(i + 2))]);
    setIndex(i);
    setFloats([]);
    onView?.(i);
    if (!seen.current.has(i)) {
      seen.current.add(i);
      // A variable reward: sometimes, not always.
      if (on.rewards && rnd() < 0.28) surprise();
    }
    if (on.endless && i > order.length - 4) setOrder((o) => [...o, ...batch()]);
  };

  const like = (i: number, x?: number, y?: number) => {
    const kind = posts[order[i] ?? 0].scene;
    dwell.current[kind] = (dwell.current[kind] ?? 0) + 4000;
    setLiked((s) => {
      const n = new Set(s);
      if (n.has(i) && x === undefined) n.delete(i);
      else n.add(i);
      return n;
    });
    if (on.sound) {
      snd.pop();
      snd.buzz(12);
    }
    if (!on.rewards) return;
    const cx = x ?? 250;
    const cy = y ?? 330;
    const glyphs = ["❤️", "💖", "✨", "❤️", "💕"];
    setBursts((b) => [
      ...b.slice(-20),
      ...Array.from({ length: 7 }, (_, k) => {
        const a = (k / 7) * Math.PI * 2 + rnd();
        return { id: nextId(), x: cx, y: cy, dx: Math.cos(a) * 70, dy: Math.sin(a) * 70 - 30, glyph: glyphs[k % glyphs.length] };
      }),
    ]);
    if (rnd() < 0.35) surprise();
  };

  const toggleRelPos = (e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).closest("[data-screen]")!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const end = !on.endless;
  const list = end ? order.slice(0, posts.length) : order;

  return (
    <div
      className={`relative mx-auto h-[min(560px,72vh)] w-full max-w-[300px] shrink-0 overflow-hidden transition-[border-color,border-width,border-radius] duration-700 sm:h-[600px] ${
        plain ? "rounded-[1.25rem] border border-ink" : "rounded-[2.6rem] border-[10px] border-[#111]"
      }`}
      style={{ fontFamily: plain ? undefined : SANS }}
    >
      <style>{phoneStyle}</style>
      <div
        data-screen
        className="relative h-full w-full overflow-hidden transition-[filter,background-color] duration-700"
        style={{ filter: on.color ? undefined : "grayscale(1)", backgroundColor: plain ? "#fff" : "#000" }}
      >
        {/* Status bar */}
        <div aria-hidden="true" className={`absolute inset-x-0 top-0 z-30 flex h-6 items-center justify-between px-5 text-[11px] ${plain ? "bg-paper text-ink" : "font-semibold text-white"}`}>
          <span>11:52</span>
          <span className="flex items-center gap-1.5">
            <span className="flex items-end gap-[1.5px]">
              {[3, 5, 7, 9].map((h) => (
                <span key={h} className="w-[2.5px] rounded-sm bg-current" style={{ height: h }} />
              ))}
            </span>
            <span>5G</span>
            <span className="relative h-[9px] w-[18px] rounded-[3px] border border-current p-[1px]">
              <span className="block h-full w-[38%] rounded-[1px] bg-current" />
            </span>
          </span>
        </div>

        {/* Header */}
        <div className={`absolute inset-x-0 top-5 z-20 flex items-center justify-between gap-2 px-4 pt-3 pb-2 text-[13px] whitespace-nowrap ${plain ? "border-b border-rule bg-paper text-ink" : "text-white"}`}>
          {plain ? (
            <span>Posts</span>
          ) : (
            <span className="font-semibold drop-shadow">
              <span className="opacity-60">Following</span>
              <span className="mx-1.5 opacity-40">|</span>
              {on.language ? "For You 🔥" : "Posts"}
            </span>
          )}
          {on.rewards ? (
            <span className="rounded-full bg-black/40 px-2 py-0.5 text-xs font-bold text-[#ffb703]" title="Streak">
              🔥{on.numbers ? " 12" : ""}
              {on.language ? <span className="ml-1 font-normal text-white">2h left!</span> : null}
            </span>
          ) : null}
        </div>

        {/* Pings */}
        <div className="pointer-events-none absolute inset-x-2 top-2 z-30 space-y-1" aria-hidden="true">
          {toasts.map((t) => (
            <div key={t.id} className="ph-toast rounded-2xl bg-white/95 px-3 py-2 text-[13px] font-medium text-black shadow-lg">
              {t.text}
            </div>
          ))}
        </div>

        {on.sound && !audio && !plain ? (
          <button
            type="button"
            onClick={() => snd.enable() && setAudio(true)}
            className="absolute top-16 left-1/2 z-30 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white"
          >
            🔊 Tap for sound
          </button>
        ) : null}

        {/* Feed */}
        <div
          ref={feed}
          onScroll={onScroll}
          tabIndex={0}
          aria-label="The feed. Scroll, or use the arrow and page keys."
          className="ph-feed absolute inset-0 snap-y snap-mandatory overflow-y-scroll"
          style={{ ["--spd" as string]: on.autoplay ? 0.55 : 1.9 }}
        >
          {list.map((k, i) => {
            const p = posts[k];
            const learned = on.algorithm && (dwellSnap[p.scene] ?? 0) > 4000 && i > 0;
            const round = Math.floor(i / posts.length);
            const likes = Math.round(p.likes * (1 + round * 0.17)) + (liked.has(i) ? 1 : 0);
            const paused = !on.autoplay && !playing.has(i);
            const play = () => !on.autoplay && setPlaying((s) => new Set(s).add(i));
            const sceneBox = (
              <div
                className={`relative h-full w-full ${paused ? "paused" : ""}`}
                style={{ touchAction: "manipulation" }}
                onClick={play}
                onPointerUp={(e) => {
                  // Double-tap to like, by mouse or by finger.
                  const prev = lastTap.current;
                  if (prev.i === i && e.timeStamp - prev.t < 320) {
                    const { x, y } = toggleRelPos(e);
                    like(i, x, y);
                    lastTap.current = { t: 0, i: -1 };
                  } else lastTap.current = { t: e.timeStamp, i };
                }}
              >
                <Scene kind={p.scene} uid={`${feedKey}-${i}`} text={p.text} cuts={on.autoplay} />
                {plain ? null : (
                  <>
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-14 z-20 h-[3px] bg-white/25">
                      <span className="ph-prog block h-full bg-white/90" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="ph-disc absolute right-3 bottom-[4.6rem] z-20 h-9 w-9 rounded-full border-[6px] border-[#222] bg-gradient-to-br from-[#ffbe0b] to-[#8338ec]"
                    />
                  </>
                )}
                {paused ? (
                  <button
                    type="button"
                    onClick={play}
                    className={`absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full text-xl ${plain ? "border border-ink bg-paper text-ink" : "bg-black/50 text-white"}`}
                    aria-label={`Play ${p.handle}'s video`}
                  >
                    ▶
                  </button>
                ) : null}
              </div>
            );

            if (plain) {
              return (
                <article key={i} className="flex h-full snap-start flex-col px-4 pt-12 pb-12 text-ink" aria-label={`Post ${i + 1}: ${p.caption}`}>
                  <div className="relative min-h-0 flex-1 overflow-hidden border border-rule">{sceneBox}</div>
                  <p className="mt-2 text-sm">
                    {p.handle} <span className="text-ink-faint">· {p.sound}</span>
                  </p>
                  <p className="leading-snug">{p.caption}</p>
                  <p className="mt-1 text-sm">
                    <button type="button" onClick={() => like(i)} className="text-accent underline underline-offset-2">
                      {liked.has(i) ? "Liked" : "Like"}
                    </button>
                    <span className="text-ink-faint"> · Reply</span>
                  </p>
                </article>
              );
            }

            return (
              <article key={i} className="relative h-full snap-start overflow-hidden" aria-label={`Post ${i + 1}: ${p.caption}`}>
                {sceneBox}
                {/* Right rail */}
                <div className="absolute right-2 bottom-32 z-10 flex flex-col items-center gap-4 text-white">
                  <span className="relative mb-1 h-10 w-10 rounded-full border-2 border-white bg-gradient-to-br from-[#ff006e] to-[#8338ec]" aria-hidden="true">
                    <span className="absolute -bottom-2 left-1/2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-[#ff1f5a] text-[11px] leading-none font-bold text-white">
                      +
                    </span>
                  </span>
                  <button type="button" onClick={() => like(i)} className="flex flex-col items-center text-xs font-semibold drop-shadow" aria-pressed={liked.has(i)} aria-label="Like">
                    <span className={`text-3xl leading-none ${liked.has(i) ? "text-[#ff1f5a]" : ""}`}>♥</span>
                    {on.numbers ? compact(likes) : null}
                  </button>
                  <span className="flex flex-col items-center text-xs font-semibold drop-shadow">
                    <span className="text-2xl leading-none">💬</span>
                    {on.numbers ? compact(p.comments) : null}
                  </span>
                  <span className="flex flex-col items-center text-xs font-semibold drop-shadow">
                    <span className="text-2xl leading-none">↗</span>
                    {on.numbers ? compact(Math.round(p.comments / 3)) : null}
                  </span>
                </div>
                {/* Comments floating up */}
                {i === index ? (
                  <div className="pointer-events-none absolute bottom-44 left-3 z-10 flex flex-col items-start gap-1" aria-hidden="true">
                    {floats.map((f) => (
                      <span key={f.id} className="ph-float rounded-full bg-black/35 px-2.5 py-1 text-[11px] text-white">
                        <span className="font-semibold opacity-80">{f.who}</span> {f.text}
                      </span>
                    ))}
                  </div>
                ) : null}
                {/* Caption */}
                <div className="absolute inset-x-0 bottom-14 z-10 bg-gradient-to-t from-black/60 to-transparent px-3 pt-10 pb-3 pr-16 text-white">
                  <p className="text-sm font-bold drop-shadow">
                    @{p.handle}
                    {on.numbers ? <span className="ml-2 font-normal opacity-80">{compact(p.views)} views</span> : null}
                  </p>
                  <p className="text-sm leading-snug drop-shadow">{p.caption}</p>
                  <p className="mt-1 truncate text-xs opacity-90">♫ {p.sound}</p>
                  {learned ? <p className="mt-1 text-xs font-semibold text-[#9bf6ff]">✨ Because you lingered on one like this</p> : null}
                  {on.language ? (
                    <p className="mt-1 text-xs font-semibold text-[#ffd60a]">{i % 3 === 0 ? "🔥 Trending now" : i % 3 === 1 ? "👀 Keep watching" : "⚡ Don't miss this"}</p>
                  ) : null}
                </div>
              </article>
            );
          })}
          {end ? (
            <div className={`flex h-full snap-start flex-col items-center justify-center px-6 text-center ${plain ? "text-ink" : "text-white"}`}>
              <p className={plain ? "text-lg" : "text-lg font-semibold"}>{on.language ? "You're all caught up! 🎉" : "That's all twelve posts."}</p>
              <p className={`mt-2 text-sm ${plain ? "text-ink-faint" : "opacity-70"}`}>{on.language ? "Come back soon. Don't miss what's next!" : "There's nothing after this."}</p>
            </div>
          ) : null}
        </div>

        {/* Bursts and surprises */}
        <div className="pointer-events-none absolute inset-0 z-30" aria-hidden="true">
          {bursts.map((b) => (
            <span
              key={b.id}
              className="ph-burst absolute text-2xl"
              style={{ left: b.x, top: b.y, ["--dx" as string]: `${b.dx}px`, ["--dy" as string]: `${b.dy}px` }}
              onAnimationEnd={() => setBursts((all) => all.filter((x) => x.id !== b.id))}
            >
              {b.glyph}
            </span>
          ))}
          {pop ? (
            <span key={pop.id} className="ph-pop absolute top-1/2 left-1/2 rounded-2xl bg-gradient-to-br from-[#ffbe0b] to-[#ff006e] px-5 py-3 text-lg font-extrabold whitespace-nowrap text-white shadow-2xl">
              {pop.text}
            </span>
          ) : null}
        </div>

        {/* Tab bar */}
        <nav
          aria-label="App tabs (not functional)"
          className={`absolute inset-x-0 bottom-0 z-20 flex items-center justify-around text-xs ${plain ? "border-t border-rule bg-paper py-2 text-ink-muted" : "h-14 bg-black text-white"}`}
        >
          <span>Home</span>
          <span>Search</span>
          {plain ? <span>Post</span> : <span className="rounded-md bg-white px-3 py-0.5 text-lg leading-tight font-bold text-black">＋</span>}
          <span className="relative">
            Inbox
            {on.pings ? (
              <span key={inbox} className="ph-badge absolute -top-2.5 -right-4 min-w-[1.1rem] rounded-full bg-[#ff1f3d] px-1 text-center text-[10px] leading-[1.1rem] font-bold text-white">
                {on.numbers ? (inbox > 99 ? "99+" : inbox) : ""}
              </span>
            ) : null}
          </span>
          <span>Me</span>
        </nav>
      </div>
    </div>
  );
}
