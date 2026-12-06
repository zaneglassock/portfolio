import type { SceneKind } from "@/lib/lab/phone";

/**
 * Twelve invented "videos", drawn as animated SVG at 9:16. Speed comes from
 * the CSS variable --spd on an ancestor (smaller is faster); pausing is done
 * by the `.paused` class. Colors are deliberately loud: the "color" layer is
 * taken away by a grayscale filter on the screen, not here.
 *
 * Each scene has a setting, some background life, and the creator's own
 * on-screen captions, which cycle. Captions are content, so they stay when
 * the app's pushy words are taken away.
 */

export const sceneStyle = `
.sc * { transform-box: fill-box; transform-origin: center; }
.sc .spin   { animation: sc-spin  calc(var(--spd) * 6s) linear infinite; }
.sc .spinf  { animation: sc-spin  calc(var(--spd) * 1.4s) linear infinite; }
.sc .bob    { animation: sc-bob   calc(var(--spd) * 1.1s) ease-in-out infinite alternate; }
.sc .bob2   { animation: sc-bob   calc(var(--spd) * 0.8s) ease-in-out infinite alternate-reverse; }
.sc .sink   { animation: sc-sink  calc(var(--spd) * 9s) ease-in infinite; }
.sc .fall   { animation: sc-fall  calc(var(--spd) * 1.3s) linear infinite; }
.sc .trickle{ animation: sc-trickle calc(var(--spd) * 5s) ease-in infinite; }
.sc .grow   { animation: sc-grow  calc(var(--spd) * 8s) ease-out infinite; transform-origin: bottom; }
.sc .pop    { animation: sc-popin calc(var(--spd) * 8s) ease-out infinite; }
.sc .blink  { animation: sc-blink calc(var(--spd) * 1.7s) steps(2) infinite; }
.sc .flash  { animation: sc-blink calc(var(--spd) * 0.5s) steps(2) infinite; }
.sc .pulse  { animation: sc-pulse calc(var(--spd) * 1s) ease-in-out infinite alternate; }
.sc .slide  { animation: sc-slide calc(var(--spd) * 3.2s) linear infinite; }
.sc .slow   { animation: sc-slide calc(var(--spd) * 14s) linear infinite; }
.sc .passby { animation: sc-pass  calc(var(--spd) * 1.6s) linear infinite; }
.sc .wave   { animation: sc-wave  calc(var(--spd) * 3s) ease-in-out infinite alternate; }
.sc .squish { animation: sc-squish calc(var(--spd) * 1.6s) ease-in-out infinite alternate; }
.sc .wag    { animation: sc-wag   calc(var(--spd) * 0.35s) ease-in-out infinite alternate; transform-origin: left center; }
.sc .flap   { animation: sc-flap  calc(var(--spd) * 0.5s) ease-in-out infinite alternate; }
.sc .sway   { animation: sc-sway  calc(var(--spd) * 2.4s) ease-in-out infinite alternate; transform-origin: bottom center; }
.sc .rise   { animation: sc-rise  calc(var(--spd) * 2.2s) ease-out infinite; }
.sc .hop    { animation: sc-hop   calc(var(--spd) * 2.4s) ease-in-out infinite; }
.sc .walk   { animation: sc-walk  calc(var(--spd) * 6s) linear infinite alternate; }
.sc .poseA  { animation: sc-swap calc(var(--spd) * 1s) linear infinite; }
.sc .poseB  { animation: sc-swap calc(var(--spd) * 1s) linear infinite reverse; }
.sc .daynight { animation: sc-dn calc(var(--spd) * 8s) ease-in-out infinite; }
.sc .cuts   { animation: sc-cuts  2.4s steps(1) infinite; transform-origin: center; }
.sc .handheld { animation: sc-hand calc(var(--spd) * 5s) ease-in-out infinite alternate; transform-origin: center; }
.sc .grain  { animation: sc-grain .4s steps(3) infinite; }
.sc .cap2 { opacity: 0; animation: sc-cap2 calc(var(--spd) * 5s) linear infinite; }
.sc .cap3 { opacity: 0; animation: sc-cap3 calc(var(--spd) * 7.5s) linear infinite; }
.sc .cap4 { opacity: 0; animation: sc-cap4 calc(var(--spd) * 10s) linear infinite; }
.sc .set   { animation: sc-set  calc(var(--spd) * 9s) ease-in infinite; }
.sc .refl  { animation: sc-refl calc(var(--spd) * 9s) ease-in infinite; }
.sc .drift { animation: sc-drift calc(var(--spd) * 16s) ease-in-out infinite alternate; }
.sc .drift2{ animation: sc-drift calc(var(--spd) * 9s) ease-in-out infinite alternate-reverse; }
.sc .shim  { animation: sc-shim calc(var(--spd) * 1.8s) ease-in-out infinite; }
.sc .kick  { animation: sc-kick calc(var(--spd) * 1.6s) ease-in-out infinite alternate; }
.sc .flick { animation: sc-flick calc(var(--spd) * .18s) ease-in-out infinite alternate; transform-origin: bottom center; }
.sc .boil  { animation: sc-boil  calc(var(--spd) * 1.2s) ease-out infinite; }
.sc .melt  { animation: sc-melt  calc(var(--spd) * 10s) ease-in infinite; }
.sc .swing { animation: sc-swing calc(var(--spd) * 2.2s) ease-in-out infinite alternate; }
.sc .press { animation: sc-press calc(var(--spd) * 1.6s) ease-in-out infinite alternate; }
.sc .ray   { animation: sc-ray   calc(var(--spd) * 4s) ease-in-out infinite alternate; }
.sc .shadow{ animation: sc-shadow calc(var(--spd) * 2.4s) ease-in-out infinite; }
.sc .ripple{ animation: sc-ripple calc(var(--spd) * 2.6s) ease-out infinite; }
.sc .count { animation: sc-count calc(var(--spd) * 10s) linear infinite; }
.sc .tilt  { animation: sc-tilt  calc(var(--spd) * 2.8s) ease-in-out infinite alternate; transform-origin: bottom center; }
.sc .perk  { animation: sc-perk  calc(var(--spd) * .9s) ease-in-out infinite alternate; transform-origin: top center; }
.sc .bounce{ animation: sc-bounce calc(var(--spd) * 1.3s) ease-in-out infinite; }
.sc .bump  { animation: sc-bump  calc(var(--spd) * .9s) ease-in-out infinite; }
.sc .scroll1 { animation: sc-scroll calc(var(--spd) * 22s) linear infinite; }
.sc .scroll2 { animation: sc-scroll calc(var(--spd) * 7s) linear infinite; }
.sc .scroll3 { animation: sc-scroll calc(var(--spd) * 1.6s) linear infinite; }
.sc .night { animation: sc-night calc(var(--spd) * 8s) ease-in-out infinite; }
.sc .arc   { animation: sc-arc   calc(var(--spd) * 8s) linear infinite; }
.sc .sweep { animation: sc-sweep calc(var(--spd) * 8s) ease-in-out infinite; }
.sc .slowA { animation: sc-swap calc(var(--spd) * 1.6s) linear infinite; }
.sc .slowB { animation: sc-swap calc(var(--spd) * 1.6s) linear infinite reverse; }
.paused .sc *, .paused.sc * { animation-play-state: paused !important; }
@keyframes sc-spin  { to { transform: rotate(360deg); } }
@keyframes sc-bob   { from { transform: translateY(-6%); } to { transform: translateY(6%); } }
@keyframes sc-sink  { from { transform: translateY(-30%); } to { transform: translateY(60%); } }
@keyframes sc-fall  { from { transform: translateY(-120%); opacity: 1; } to { transform: translateY(900%); opacity: .2; } }
@keyframes sc-trickle { 0%, 40% { transform: translateY(0); } 100% { transform: translateY(1400%); opacity: .3; } }
@keyframes sc-grow  { from { transform: scaleY(.15); } 70%, to { transform: scaleY(1); } }
@keyframes sc-popin { 0%, 20% { transform: scale(0); } 45%, 100% { transform: scale(1); } }
@keyframes sc-blink { 50% { opacity: 0; } }
@keyframes sc-pulse { from { transform: scale(.85); } to { transform: scale(1.12); } }
@keyframes sc-slide { from { transform: translateX(-60%); } to { transform: translateX(160%); } }
@keyframes sc-pass  { from { transform: translateX(260%); } to { transform: translateX(-260%); } }
@keyframes sc-wave  { from { transform: translateX(-4%) translateY(2%); } to { transform: translateX(4%) translateY(-2%); } }
@keyframes sc-squish{ from { transform: scale(1.25, .8); } to { transform: scale(.85, 1.2); } }
@keyframes sc-wag   { from { transform: rotate(-25deg); } to { transform: rotate(25deg); } }
@keyframes sc-flap  { from { transform: scaleY(1); } to { transform: scaleY(-.6); } }
@keyframes sc-sway  { from { transform: rotate(-4deg); } to { transform: rotate(4deg); } }
@keyframes sc-rise  { from { transform: translateY(0); opacity: .9; } to { transform: translateY(-260%); opacity: 0; } }
@keyframes sc-hop   { 0%, 55%, 100% { transform: translateY(0) rotate(0); } 70% { transform: translateY(-38%) rotate(-12deg); } 85% { transform: translateY(-10%) rotate(4deg); } }
@keyframes sc-walk  { from { transform: translateX(0); } to { transform: translateX(120%); } }
@keyframes sc-dn    { 0%, 100% { opacity: 0; } 50% { opacity: .55; } }
@keyframes sc-cuts  { 0% { transform: none; } 33% { transform: scale(1.22) translate(-5%, 4%); } 66% { transform: scale(1.1) translate(5%, -4%); } }
@keyframes sc-hand { 0% { transform: translate(0, 0) rotate(0); } 30% { transform: translate(-1.2px, .8px) rotate(-.4deg); } 60% { transform: translate(1px, -.6px) rotate(.3deg); } 100% { transform: translate(-.4px, 1px) rotate(-.2deg); } }
@keyframes sc-grain { 0% { transform: translate(0, 0); } 33% { transform: translate(-6px, 4px); } 66% { transform: translate(5px, -3px); } }
@keyframes sc-cap2 { 0%, 48% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes sc-cap3 { 0%, 31% { opacity: 1; } 33%, 100% { opacity: 0; } }
@keyframes sc-cap4 { 0%, 23% { opacity: 1; } 25%, 100% { opacity: 0; } }
@keyframes sc-set   { from { transform: translateY(-18px); } to { transform: translateY(36px); } }
@keyframes sc-refl  { from { opacity: 1; } 85% { opacity: .15; } to { opacity: 0; } }
@keyframes sc-drift { from { transform: translateX(-10px); } to { transform: translateX(10px); } }
@keyframes sc-shim  { 0%, 100% { opacity: .95; transform: scaleX(1); } 50% { opacity: .35; transform: scaleX(.6); } }
@keyframes sc-kick  { from { transform: rotate(-10deg); } to { transform: rotate(12deg); } }
@keyframes sc-swap { 0%, 49.9% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes sc-flick { from { transform: scale(1.06, .8); } to { transform: scale(.94, 1.14); } }
@keyframes sc-boil  { 0% { transform: scale(0); opacity: 1; } 70% { transform: scale(1); opacity: .9; } 100% { transform: scale(1.3); opacity: 0; } }
@keyframes sc-melt  { 0%, 22% { transform: scale(0); } 27% { transform: scale(1); } 80% { transform: scale(.3); } 100% { transform: scale(0); } }
@keyframes sc-swing { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }
@keyframes sc-press { from { transform: translateY(5px); } to { transform: translateY(-3px); } }
@keyframes sc-ray   { from { opacity: .25; } to { opacity: .75; } }
@keyframes sc-shadow { 0%, 55%, 100% { transform: scaleX(1); opacity: .35; } 70% { transform: scaleX(.55); opacity: .15; } 85% { transform: scaleX(.85); opacity: .28; } }
@keyframes sc-ripple { from { transform: scale(.3); opacity: .9; } to { transform: scale(1.4); opacity: 0; } }
@keyframes sc-count { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 151; } }
@keyframes sc-tilt  { 0%, 30% { transform: rotate(-4deg); } 70%, 100% { transform: rotate(14deg); } }
@keyframes sc-perk  { from { transform: rotate(-6deg); } to { transform: rotate(12deg); } }
@keyframes sc-bounce { 0%, 55%, 100% { transform: translateY(0); } 72% { transform: translateY(-9px); } 86% { transform: translateY(-1px); } }
@keyframes sc-bump  { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(.8px); } }
@keyframes sc-scroll { from { transform: translateX(0); } to { transform: translateX(-180px); } }
@keyframes sc-night { 0%, 25%, 75%, 100% { opacity: 0; } 45%, 55% { opacity: .8; } }
@keyframes sc-arc   { 0% { transform: translate(-56px, 70px); } 25% { transform: translate(-30px, 18px); } 50% { transform: translate(0, 0); } 75% { transform: translate(30px, 18px); } 100% { transform: translate(56px, 70px); } }
@keyframes sc-sweep { 0%, 100% { transform: translateX(0); opacity: .5; } 30% { transform: translateX(28px); opacity: .2; } 45%, 55% { transform: translateX(28px); opacity: 0; } 56% { transform: translateX(-28px); opacity: 0; } 70% { transform: translateX(-28px); opacity: .2; } }
@media (prefers-reduced-motion: reduce) { .sc * { animation-play-state: paused !important; } }
`;

type P = { uid: string; text?: string };

/** Rounded, so server and browser print the same path. */
const r2 = (v: number) => Math.round(v * 100) / 100;

const SANS = "ui-sans-serif, system-ui, -apple-system, sans-serif";

/** The creator's on-screen captions, one at a time, in turn. */
function Captions({ lines, y = 74 }: { lines: string[]; y?: number }) {
  const n = Math.min(Math.max(lines.length, 2), 4);
  const total = n === 2 ? 5 : n === 3 ? 7.5 : 10;
  return (
    <g>
      {lines.slice(0, n).map((l, i) => (
        <text
          key={i}
          className={`cap${n}`}
          style={{ animationDelay: `calc(var(--spd) * ${r2((-total / n) * (n - i))}s)` }}
          x={90}
          y={y}
          textAnchor="middle"
          fontFamily={SANS}
          fontWeight={800}
          fontSize={11.5}
          fill="#fff"
          stroke="#000"
          strokeWidth={3}
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          {l}
        </text>
      ))}
    </g>
  );
}

function Bird({ x, y, s = 1, d = 0 }: { x: number; y: number; s?: number; d?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path className="flap" style={{ animationDelay: `${d}s` }} d="M-6 0 Q -3 -4 0 0 Q 3 -4 6 0" stroke="#2b1055" strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </g>
  );
}

/** A soft light: a radial gradient fading to nothing. */
function Glow({ id, cx, cy, r, color, o = 0.8, className, style }: { id: string; cx: number; cy: number; r: number; color: string; o?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={o} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle className={className} style={style} cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
    </>
  );
}

/** A vertical gradient in scene units, from y1 to y2. Stops: [offset, color, opacity?]. */
function VGrad({ id, y1, y2, stops }: { id: string; y1: number; y2: number; stops: [number, string, number?][] }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={y1} x2="0" y2={y2}>
      {stops.map(([o, c, op], i) => (
        <stop key={i} offset={o} stopColor={c} stopOpacity={op ?? 1} />
      ))}
    </linearGradient>
  );
}

/** A horizontal gradient across each shape's own box. */
function HGrad({ id, stops }: { id: string; stops: [number, string, number?][] }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      {stops.map(([o, c, op], i) => (
        <stop key={i} offset={o} stopColor={c} stopOpacity={op ?? 1} />
      ))}
    </linearGradient>
  );
}

/**
 * A leaf from (x, y) pointing at angle a (degrees, SVG coordinates: 0 is
 * right, -90 is up), length l, half-width w. Returns the outline and the rib.
 * Drawn in place, so no rotate() is needed (every scene element scales and
 * turns about its own centre).
 */
function leaf(x: number, y: number, a: number, l: number, w: number) {
  const t = (a * Math.PI) / 180;
  const ux = Math.cos(t);
  const uy = Math.sin(t);
  const at = (k: number, s: number) => `${r2(x + ux * l * k - uy * w * s)} ${r2(y + uy * l * k + ux * w * s)}`;
  const tip = `${r2(x + ux * l)} ${r2(y + uy * l)}`;
  return {
    d: `M${r2(x)} ${r2(y)} C ${at(0.2, 1.1)} ${at(0.7, 1)} ${tip} C ${at(0.7, -1)} ${at(0.2, -1.1)} ${r2(x)} ${r2(y)} Z`,
    rib: `M${r2(x)} ${r2(y)} L ${at(0.85, 0)}`,
  };
}

/** A heart centred on (cx, cy), about 3s wide. */
function heart(cx: number, cy: number, s: number) {
  return `M${r2(cx)} ${r2(cy + 0.9 * s)} C ${r2(cx - 1.7 * s)} ${r2(cy - 0.2 * s)} ${r2(cx - 0.9 * s)} ${r2(cy - 1.4 * s)} ${r2(cx)} ${r2(cy - 0.5 * s)} C ${r2(cx + 0.9 * s)} ${r2(cy - 1.4 * s)} ${r2(cx + 1.7 * s)} ${r2(cy - 0.2 * s)} ${r2(cx)} ${r2(cy + 0.9 * s)} Z`;
}

/** A four-point sparkle centred on (cx, cy). */
function sparkle(cx: number, cy: number, s: number) {
  return `M${r2(cx)} ${r2(cy - s)} Q ${r2(cx + s * 0.18)} ${r2(cy - s * 0.18)} ${r2(cx + s)} ${r2(cy)} Q ${r2(cx + s * 0.18)} ${r2(cy + s * 0.18)} ${r2(cx)} ${r2(cy + s)} Q ${r2(cx - s * 0.18)} ${r2(cy + s * 0.18)} ${r2(cx - s)} ${r2(cy)} Q ${r2(cx - s * 0.18)} ${r2(cy - s * 0.18)} ${r2(cx)} ${r2(cy - s)} Z`;
}

/** A point on a cubic Bézier. */
function bez(p: number[], t: number): [number, number] {
  const m = 1 - t;
  const a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, d = t * t * t;
  return [a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]];
}

const scenes: Record<SceneKind, (p: P) => React.ReactNode> = {
  sunset: ({ uid }) => {
    // Composed inside the part of the frame the app leaves visible: left of the
    // action column, between the caption and the username. Horizon at y 176.
    const H = 176;
    const deckTop = (x: number) => 214 - (x + 4) * 0.14;
    const deckBot = (x: number) => 224 - (x + 4) * 0.2;
    return (
      <>
        <defs>
          <linearGradient id={`sky-${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={H}>
            <stop offset="0" stopColor="#3a0ca3" />
            <stop offset="0.32" stopColor="#b5179e" />
            <stop offset="0.62" stopColor="#ff4d6d" />
            <stop offset="0.86" stopColor="#ff9e00" />
            <stop offset="1" stopColor="#ffd166" />
          </linearGradient>
          <linearGradient id={`sea-${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1={H} x2="0" y2="320">
            <stop offset="0" stopColor="#ff8c42" />
            <stop offset="0.1" stopColor="#d81b60" />
            <stop offset="0.45" stopColor="#5a189a" />
            <stop offset="1" stopColor="#10002b" />
          </linearGradient>
          <radialGradient id={`sun-${uid}`}>
            <stop offset="0" stopColor="#fffdf0" />
            <stop offset="0.55" stopColor="#fff1a8" />
            <stop offset="1" stopColor="#ffb703" />
          </radialGradient>
          <radialGradient id={`glow-${uid}`}>
            <stop offset="0" stopColor="#ffe8a3" stopOpacity={0.85} />
            <stop offset="0.35" stopColor="#ffb35c" stopOpacity={0.45} />
            <stop offset="1" stopColor="#ff4d6d" stopOpacity={0} />
          </radialGradient>
          <linearGradient id={`cloud-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7b2cbf" />
            <stop offset="1" stopColor="#ff85a1" />
          </linearGradient>
          <linearGradient id={`cloudlit-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e0529c" />
            <stop offset="1" stopColor="#ffd6a5" />
          </linearGradient>
          <clipPath id={`above-${uid}`}>
            <rect width={180} height={H} />
          </clipPath>
        </defs>

        {/* Sky and sea */}
        <rect width={180} height={H} fill={`url(#sky-${uid})`} />
        <rect y={H} width={180} height={320 - H} fill={`url(#sea-${uid})`} />

        {/* High cloud, drifting slowly (far away) */}
        <g className="drift" opacity={0.8}>
          <ellipse cx={34} cy={58} rx={44} ry={4.5} fill={`url(#cloud-${uid})`} />
          <ellipse cx={86} cy={64} rx={34} ry={3.5} fill={`url(#cloud-${uid})`} />
          <ellipse cx={150} cy={54} rx={40} ry={4.5} fill={`url(#cloud-${uid})`} />
        </g>

        {/* The sun, setting into the sea; clipped at the horizon */}
        <g clipPath={`url(#above-${uid})`}>
          <g className="set">
            <circle cx={82} cy={160} r={90} fill={`url(#glow-${uid})`} />
            {/* Faint beams through the haze */}
            {[[-150, 10], [-118, 8], [-62, 9], [-30, 10]].map(([a, w], i) => {
              const u = ((a + w / 2) * Math.PI) / 180;
              const v = ((a - w / 2) * Math.PI) / 180;
              return (
                <path
                  key={i}
                  className="ray"
                  style={{ animationDelay: `${r2(i * -1.1)}s` }}
                  d={`M82 160 L ${r2(82 + Math.cos(u) * 120)} ${r2(160 + Math.sin(u) * 120)} L ${r2(82 + Math.cos(v) * 120)} ${r2(160 + Math.sin(v) * 120)} Z`}
                  fill="#fff1c1"
                  fillOpacity={0.22}
                />
              );
            })}
            <circle cx={82} cy={160} r={20} fill={`url(#sun-${uid})`} />
          </g>
        </g>

        {/* Lower cloud, lit from below, drifting faster (nearer) */}
        <g className="drift2" opacity={0.9}>
          <ellipse cx={24} cy={116} rx={34} ry={3.2} fill={`url(#cloudlit-${uid})`} />
          <ellipse cx={42} cy={111} rx={18} ry={2.4} fill={`url(#cloudlit-${uid})`} />
          <ellipse cx={122} cy={122} rx={40} ry={3.6} fill={`url(#cloudlit-${uid})`} />
        </g>
        {/* Haze bands across the low sun */}
        <rect x={0} y={164} width={180} height={1.4} fill="#ff5d8f" opacity={0.45} />
        <rect x={0} y={169.5} width={180} height={1} fill="#ff5d8f" opacity={0.35} />

        {/* Far land and an island, softened by distance */}
        <path d={`M-5 ${H} V166 Q12 160 26 164 Q40 156 52 166 Q58 171 66 ${H} Z`} fill="#7b2cbf" opacity={0.8} />
        <path d={`M118 ${H} Q130 170 144 171.5 Q160 172 178 ${H} Z`} fill="#6a1b9a" opacity={0.7} />
        {/* A sailboat far out */}
        <g className="drift">
          <path d="M112 175 L121 175 L119.5 176.6 L113.5 176.6 Z" fill="#3c096c" />
          <path d="M116.5 174.6 L116.5 166 L120.5 174.6 Z" fill="#3c096c" />
        </g>

        {/* Glow on the water, and the sun's broken reflection */}
        <ellipse cx={82} cy={H + 4} rx={72} ry={10} fill={`url(#glow-${uid})`} opacity={0.8} />
        <g className="refl">
          {Array.from({ length: 11 }, (_, i) => {
            const w = 22 - i * 1.2 + (i % 3) * 3;
            return (
              <rect
                key={i}
                className="shim"
                style={{ animationDelay: `${r2(i * -0.27)}s` }}
                x={r2(82 - w / 2 + ((i % 2) * 2 - 1) * 1.5)}
                y={r2(H + 3 + i * 6.3)}
                width={r2(w)}
                height={1.6}
                rx={0.8}
                fill="#ffe29a"
              />
            );
          })}
        </g>
        {/* Swell lines, fainter toward the horizon */}
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            className="wave"
            style={{ animationDelay: `${r2(i * -0.4)}s` }}
            d={`M-10 ${186 + i * 14} Q 40 ${183 + i * 14} 90 ${186 + i * 14} T 190 ${186 + i * 14}`}
            stroke="#ff9eb5"
            strokeWidth={0.5 + i * 0.12}
            strokeDasharray={`${18 + i * 4} ${10 + i * 3}`}
            opacity={0.18 + i * 0.03}
            fill="none"
          />
        ))}
        {/* Sparkles nearer the camera */}
        {[[60, 236], [104, 248], [72, 262], [92, 230], [48, 252]].map(([x, y], i) => (
          <circle key={i} className="flash" style={{ animationDelay: `${r2(i * -0.21)}s` }} cx={x} cy={y} r={0.9} fill="#fff3c4" />
        ))}

        {/* Birds: a near flock crossing, two far ones drifting */}
        <g className="slow">
          <Bird x={40} y={128} />
          <Bird x={52} y={121} s={0.85} d={-0.2} />
          <Bird x={62} y={131} s={0.7} d={-0.35} />
        </g>
        <g className="drift2">
          <Bird x={104} y={98} s={0.45} d={-0.1} />
          <Bird x={111} y={94} s={0.4} d={-0.3} />
        </g>

        {/* The pier, in perspective, with posts and their reflections */}
        {[6, 30, 54, 76, 92].map((x) => {
          const w = 5 - x * 0.03;
          const top = deckBot(x) - 1;
          const len = 26 - x * 0.12;
          return (
            <g key={x}>
              <rect x={r2(x - w / 2)} y={r2(top)} width={r2(w)} height={r2(len)} fill="#14002a" />
              <rect x={r2(x - w / 2)} y={r2(top + len)} width={r2(w)} height={r2(len * 0.7)} fill="#14002a" opacity={0.3} />
            </g>
          );
        })}
        <path d={`M-4 214 L96 200 L96 204 L-4 224 Z`} fill="#14002a" />
        <path d="M-4 214 L96 200" stroke="#ffb38a" strokeWidth={0.7} opacity={0.75} />
        {/* A lamp on the pier */}
        <rect x={61.3} y={r2(deckTop(62) - 19)} width={1.4} height={19} fill="#14002a" />
        <circle className="pulse" cx={62} cy={r2(deckTop(62) - 19.5)} r={3.4} fill="#ffc46b" opacity={0.55} />
        <circle cx={62} cy={r2(deckTop(62) - 19.5)} r={1.5} fill="#fff6d6" />

        {/* Someone sitting at the end, facing the sun, one foot swinging */}
        <g stroke="#14002a" strokeLinecap="round" fill="none">
          <path d="M96 190 L 90 199.6" strokeWidth={1.8} />
          <path d="M94 198 L 97 189" strokeWidth={4.2} />
          <path d="M94 199 L 100 200.6" strokeWidth={3} />
          <path className="kick" style={{ transformOrigin: "50% 0%" }} d="M100 200.6 L 101 211" strokeWidth={2.4} />
        </g>
        <circle cx={99} cy={182.6} r={3.6} fill="#14002a" />
        <path className="sway" d="M96 182 Q 93 184 92.5 187" stroke="#14002a" strokeWidth={1.2} fill="none" strokeLinecap="round" />
        <path d="M100.6 179.6 A3.6 3.6 0 0 1 102.4 184" stroke="#ffc38a" strokeWidth={0.7} fill="none" />
        <path d="M97.8 189.5 L 95.2 197" stroke="#ffb38a" strokeWidth={0.6} opacity={0.6} />
      </>
    );
  },
  pasta: ({ uid }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    return (
      <>
        <defs>
          <VGrad id={id("wall")} y1={0} y2={150} stops={[[0, "#ffe9a8"], [1, "#ffb35c"]]} />
          <VGrad id={id("hob")} y1={146} y2={320} stops={[[0, "#3a3f58"], [0.3, "#1f2233"], [1, "#0b0c14"]]} />
          <HGrad id={id("steel")} stops={[[0, "#3d4559"], [0.28, "#e8edf5"], [0.42, "#9aa4b8"], [0.8, "#4a5368"], [1, "#262c3b"]]} />
          <radialGradient id={id("water")} cx="0.42" cy="0.4">
            <stop offset="0" stopColor="#fffbe6" />
            <stop offset="0.6" stopColor="#ffe08a" />
            <stop offset="1" stopColor="#e9a23b" />
          </radialGradient>
          <linearGradient id={id("shaft")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.6} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
          <HGrad id={id("wood")} stops={[[0, "#f0c58a"], [1, "#a8692e"]]} />
        </defs>

        {/* Tiled wall, a shaft of window light across it */}
        <rect width={180} height={150} fill={url("wall")} />
        {Array.from({ length: 7 }, (_, r) =>
          Array.from({ length: 8 }, (_, c) => (
            <rect key={`${r}-${c}`} x={c * 26 + (r % 2) * 13 - 13} y={r * 22} width={25} height={21} rx={2} fill="#fff" fillOpacity={0.1} stroke="#fff" strokeOpacity={0.55} strokeWidth={0.8} />
          )),
        )}
        <path d="M0 0 H 70 L 150 150 H 50 Z" fill={url("shaft")} />

        {/* Stovetop, the burner lit */}
        <rect y={146} width={180} height={174} fill={url("hob")} />
        <rect y={146} width={180} height={1.5} fill="#8a93ad" opacity={0.7} />
        <Glow id={id("gas")} cx={68} cy={214} r={60} color="#4cc9f0" o={0.55} />
        <ellipse cx={68} cy={216} rx={46} ry={6} fill="#000" opacity={0.55} />
        {Array.from({ length: 10 }, (_, i) => {
          const x = 26 + i * 9.4;
          return (
            <g key={i} className="flick" style={{ animationDelay: `${r2(i * -0.07)}s` }}>
              <path d={`M${r2(x)} 217 q -3.2 -5 0 -11 q 3.2 6 0 11 Z`} fill="#4895ef" />
              <path d={`M${r2(x)} 217 q -1.4 -3 0 -6 q 1.4 3 0 6 Z`} fill="#caf0f8" />
            </g>
          );
        })}
        <path d="M8 219 H 128 M20 212 V 226 M68 210 V 228 M116 212 V 226" stroke="#0b0c14" strokeWidth={3} strokeLinecap="round" />

        {/* The pot */}
        <rect x={6} y={154} width={14} height={6} rx={3} fill="#262c3b" />
        <rect x={116} y={154} width={14} height={6} rx={3} fill="#262c3b" />
        <path d="M18 150 L 22 206 Q 68 222 114 206 L 118 150 Z" fill={url("steel")} />
        <path d="M34 158 L 36 206" stroke="#fff" strokeWidth={2.5} opacity={0.45} strokeLinecap="round" />
        <path d="M22 200 Q 68 216 114 200" stroke="#000" strokeWidth={1} opacity={0.25} fill="none" />
        <ellipse cx={68} cy={150} rx={47} ry={11} fill={url("water")} />
        <ellipse cx={68} cy={151} rx={46} ry={10} fill="none" stroke="#b07020" strokeOpacity={0.35} strokeWidth={2} />

        {/* Pasta, simmering; bubbles; the butter, from step 2 */}
        <g className="wave">
          {["M30 151 Q 46 143 60 151 T 90 149", "M40 155 Q 58 161 76 153 T 104 154", "M28 147 Q 44 151 56 145 T 84 145", "M50 157 Q 64 149 80 157 T 102 147", "M60 144 Q 76 150 90 143 T 108 150"].map((d, i) => (
            <g key={i}>
              <path d={d} stroke="#e9b44c" strokeWidth={2.6} fill="none" strokeLinecap="round" />
              <path d={d} stroke="#fff6cf" strokeWidth={1.1} fill="none" strokeLinecap="round" />
            </g>
          ))}
        </g>
        {[[34, 151], [46, 147], [58, 155], [70, 146], [82, 153], [94, 149], [104, 152], [52, 150], [76, 157], [88, 145]].map(([x, y], i) => (
          <circle key={i} className="boil" style={{ animationDelay: `${r2(i * -0.13)}s` }} cx={x} cy={y} r={1.4 + (i % 3) * 0.5} fill="#fff" fillOpacity={0.25} stroke="#fff" strokeWidth={0.8} />
        ))}
        <g className="melt">
          <ellipse cx={54} cy={150} rx={11} ry={3.2} fill="#ffe066" opacity={0.75} />
          <rect x={47} y={142} width={14} height={8} rx={2} fill="#fff3a3" stroke="#f2c94c" strokeWidth={0.8} />
          <path d="M49 144 H 57" stroke="#fff" strokeWidth={1} strokeLinecap="round" />
        </g>

        {/* Wooden spoon, stirring */}
        <g className="sway">
          <path d="M84 150 L 114 86" stroke={url("wood")} strokeWidth={5} strokeLinecap="round" />
          <path d="M86 146 L 113 89" stroke="#fff" strokeWidth={0.8} opacity={0.5} strokeLinecap="round" />
        </g>

        {/* Steam */}
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 36 + i * 16;
          const d = `M${x} 138 c -6 -10 6 -18 0 -28 c -6 -10 6 -18 0 -28`;
          return (
            <g key={i} className="rise" style={{ animationDelay: `${r2(i * -0.45)}s` }}>
              <path d={d} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.18} />
              <path d={d} stroke="#fff" strokeWidth={2.5} fill="none" strokeLinecap="round" opacity={0.55} />
            </g>
          );
        })}

        {/* A wedge of parmesan */}
        <path d="M120 206 L 140 206 L 140 188 Z" fill="#ffe9a8" />
        <path d="M120 206 L 140 188" stroke="#e9c46a" strokeWidth={1} />
        <circle cx={134} cy={200} r={1.2} fill="#f1c75b" />
        <circle cx={137} cy={194} r={0.9} fill="#f1c75b" />
      </>
    );
  },
  rain: ({ uid }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    const bokeh: [number, number, number, string][] = [
      [26, 96, 12, "y"], [58, 120, 9, "p"], [104, 88, 14, "t"], [132, 124, 10, "y"], [40, 176, 15, "b"], [88, 196, 11, "p"],
      [120, 206, 13, "y"], [70, 82, 7, "b"], [20, 140, 8, "p"], [140, 180, 9, "t"], [100, 150, 6, "y"], [60, 212, 8, "t"],
    ];
    const tones: Record<string, string> = { y: "#ffd166", p: "#ef476f", t: "#06d6a0", b: "#4cc9f0" };
    return (
      <>
        <defs>
          <VGrad id={id("wall")} y1={0} y2={320} stops={[[0, "#4a1d7a"], [1, "#22093f"]]} />
          <VGrad id={id("night")} y1={62} y2={234} stops={[[0, "#0b1d51"], [0.55, "#3a0ca3"], [1, "#b5179e"]]} />
          <VGrad id={id("fog")} y1={196} y2={234} stops={[[0, "#fff", 0], [1, "#fff", 0.32]]} />
          {Object.entries(tones).map(([k, c]) => (
            <radialGradient key={k} id={id(`bk${k}`)}>
              <stop offset="0" stopColor={c} stopOpacity={0.6} />
              <stop offset="0.75" stopColor={c} stopOpacity={0.45} />
              <stop offset="1" stopColor={c} stopOpacity={0} />
            </radialGradient>
          ))}
          <HGrad id={id("curtain")} stops={[[0, "#ff7096"], [0.3, "#ffb3c6"], [0.55, "#c9184a"], [0.8, "#ff7096"], [1, "#a4133c"]]} />
          <HGrad id={id("mug")} stops={[[0, "#ffd166"], [0.4, "#f4a261"], [1, "#b8692b"]]} />
          <clipPath id={id("glass")}>
            <rect x={12} y={62} width={138} height={172} />
          </clipPath>
        </defs>

        {/* The room, lit warm from a lamp off to the right */}
        <rect width={180} height={320} fill={url("wall")} />
        <Glow id={id("lamp")} cx={176} cy={262} r={130} color="#ff9e6d" o={0.45} />

        {/* Through the glass: the city at night, out of focus */}
        <g clipPath={url("glass")}>
          <rect x={12} y={62} width={138} height={172} fill={url("night")} />
          {[[12, 180, 22], [34, 160, 18], [52, 190, 26], [78, 150, 20], [98, 175, 24], [122, 165, 28]].map(([x, y, w], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={234 - y} fill="#1b0b4a" opacity={0.75} />
              {Array.from({ length: 4 }, (_, j) => (
                <rect key={j} x={x + 4 + (j % 2) * (w / 2)} y={y + 6 + Math.floor(j / 2) * 12} width={3} height={4} fill="#ffd166" opacity={(i + j) % 3 ? 0.5 : 0.15} />
              ))}
            </g>
          ))}
          {bokeh.map(([x, y, r, t], i) => (
            <circle key={i} className="pulse" style={{ animationDelay: `${r2(i * -0.37)}s` }} cx={x} cy={y} r={r} fill={url(`bk${t}`)} />
          ))}
          <Glow id={id("refl")} cx={116} cy={104} r={24} color="#ffcf8b" o={0.35} />
          {/* Beads of water, and drops running down */}
          {Array.from({ length: 34 }, (_, i) => {
            const x = 16 + ((i * 53) % 132);
            const y = 66 + ((i * 37) % 164);
            const r = 0.8 + (i % 4) * 0.45;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={r} fill="#dff6ff" opacity={0.5} />
                <circle cx={r2(x - r * 0.35)} cy={r2(y - r * 0.35)} r={r2(r * 0.35)} fill="#fff" />
              </g>
            );
          })}
          {Array.from({ length: 7 }, (_, i) => {
            const x = 22 + ((i * 41) % 120);
            const y = 70 + ((i * 29) % 40);
            return (
              <g key={i} className="trickle" style={{ animationDelay: `${r2(i * -0.71)}s` }}>
                <path d={`M${x} ${y - 14} Q ${x + 1} ${y - 7} ${x} ${y}`} stroke="#dff6ff" strokeWidth={1} opacity={0.35} fill="none" />
                <ellipse cx={x} cy={y} rx={1.7} ry={2.3} fill="#e8fbff" opacity={0.9} />
                <circle cx={r2(x - 0.6)} cy={r2(y - 0.8)} r={0.5} fill="#fff" />
              </g>
            );
          })}
          <rect x={12} y={196} width={138} height={38} fill={url("fog")} />
        </g>

        {/* Window frame */}
        <rect x={12} y={62} width={138} height={172} fill="none" stroke="#f4e9ff" strokeWidth={7} />
        <rect x={15.5} y={65.5} width={131} height={165} fill="none" stroke="#c9b8e8" strokeWidth={1} />
        <rect x={78} y={62} width={5} height={172} fill="#f4e9ff" />
        <rect x={12} y={146} width={138} height={4} fill="#f4e9ff" />

        {/* Curtain */}
        <rect y={36} width={180} height={3} fill="#e0c3fc" />
        <path className="sway" d="M0 38 H 30 Q 22 140 34 260 H 0 Z" fill={url("curtain")} />

        {/* Sill, a small plant, a mug of something hot */}
        <rect x={0} y={250} width={180} height={10} fill="#000" opacity={0.2} />
        <rect x={4} y={234} width={172} height={8} fill="#f4e9ff" />
        <rect x={4} y={242} width={172} height={8} fill="#c9b8e8" />
        <path d="M27 222 H 43 L 41 234 H 29 Z" fill="#e76f51" />
        {[[35, 222, -120, 10, 3], [35, 222, -60, 10, 3], [35, 222, -90, 12, 3], [35, 222, -150, 8, 2.6], [35, 222, -30, 8, 2.6]].map(([x, y, a, l, w], i) => (
          <path key={i} d={leaf(x, y, a, l, w).d} fill={i % 2 ? "#52b788" : "#2d6a4f"} />
        ))}
        <path d="M116 218 q 7 0 7 6 q 0 6 -8 6" stroke="#f4a261" strokeWidth={2.6} fill="none" />
        <path d="M96 214 H 116 L 114 234 H 98 Z" fill={url("mug")} />
        <ellipse cx={106} cy={214} rx={10} ry={2.4} fill="#6f3b1a" stroke="#ffe5a0" strokeWidth={0.8} />
        {[0, 1].map((i) => (
          <path key={i} className="rise" style={{ animationDelay: `${i * -1.1}s` }} d={`M${102 + i * 7} 210 q -4 -6 0 -12 q 4 -6 0 -12`} stroke="#fff" strokeWidth={2} fill="none" opacity={0.6} strokeLinecap="round" />
        ))}
      </>
    );
  },
  dance: ({ uid }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    // String lights hang in two dips; this finds the wire's height at x.
    const wire = (x: number) => {
      if (x <= 90) {
        const t = x / 90;
        return (1 - t) ** 2 * 46 + 2 * t * (1 - t) * 62 + t * t * 48;
      }
      const t = (x - 90) / 90;
      return (1 - t) ** 2 * 48 + 2 * t * (1 - t) * 34 + t * t * 48;
    };
    const skin = "#ffd6a5";
    const hood = "#00f5d4";
    const pants = "#1d3557";
    const limb = (pts: number[][], c: string, w: number) => (
      <path d={`M${pts.map((p) => p.join(" ")).join(" L ")}`} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    );
    return (
      <>
        <defs>
          <VGrad id={id("wall")} y1={0} y2={214} stops={[[0, "#7b2ff7"], [1, "#f107a3"]]} />
          <VGrad id={id("floor")} y1={214} y2={320} stops={[[0, "#4a1a6b"], [1, "#1f0038"]]} />
          <linearGradient id={id("poster")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fee440" />
            <stop offset="1" stopColor="#ff6d00" />
          </linearGradient>
        </defs>

        {/* Bedroom wall, washed by the ring light */}
        <rect width={180} height={214} fill={url("wall")} />
        <Glow id={id("wash")} cx={118} cy={110} r={110} color="#ffe3f1" o={0.5} />

        {/* String lights */}
        <path d="M0 46 Q 45 62 90 48 T 180 48" stroke="#fff" strokeWidth={0.8} fill="none" opacity={0.6} />
        {Array.from({ length: 9 }, (_, i) => {
          const x = 10 + i * 20;
          const y = r2(wire(x) + 2.5);
          const c = ["#fee440", "#00f5d4", "#ff99c8"][i % 3];
          return (
            <g key={i}>
              <Glow id={id(`bulb${i}`)} className="blink" style={{ animationDelay: `${r2(i * -0.21)}s` }} cx={x} cy={y} r={7} color={c} o={0.8} />
              <circle cx={x} cy={y} r={1.9} fill={c} />
            </g>
          );
        })}

        {/* A poster, taped up */}
        <path d="M12 94 L 46 91 L 49 138 L 15 141 Z" fill={url("poster")} />
        <circle cx={31} cy={110} r={8} fill="#f15bb5" />
        <path d="M17 126 L 47 123 M17 131 L 47 128" stroke="#3a0ca3" strokeWidth={2} />
        <rect x={10} y={91} width={6} height={3} fill="#fff" opacity={0.7} />
        <rect x={44} y={88} width={6} height={3} fill="#fff" opacity={0.7} />

        {/* The end of a bed */}
        <path d="M-4 192 H 26 Q 32 192 32 198 V 230 H -4 Z" fill="#4cc9f0" />
        <path d="M-4 192 H 26 Q 32 192 32 198 V 202 H -4 Z" fill="#90e0ef" />
        <rect x={-4} y={230} width={36} height={6} fill="#3a0ca3" />

        {/* Ring light on a stand, filming */}
        <Glow id={id("ring")} cx={122} cy={104} r={40} color="#fff" o={0.6} />
        <path d="M122 121 V 232 M122 232 L 110 240 M122 232 L 134 240" stroke="#ddd" strokeWidth={1.6} fill="none" />
        <circle cx={122} cy={104} r={17} fill="none" stroke="#fff" strokeWidth={5.5} />
        <circle cx={122} cy={104} r={17} fill="none" stroke="#ffe3f1" strokeWidth={1.2} opacity={0.8} />
        <rect x={118} y={97} width={8} height={14} rx={1.5} fill="#111" />

        {/* Floor and rug */}
        <rect y={214} width={180} height={106} fill={url("floor")} />
        {Array.from({ length: 11 }, (_, i) => {
          const x = -60 + i * 30;
          return <path key={i} d={`M${r2(90 + (x - 90) * 0.35)} 214 L ${x} 320`} stroke="#000" strokeOpacity={0.25} strokeWidth={0.8} />;
        })}
        <ellipse cx={66} cy={228} rx={50} ry={10} fill="#ff99c8" />
        <ellipse cx={66} cy={228} rx={42} ry={7.5} fill="none" stroke="#fee440" strokeWidth={1.2} strokeDasharray="3 2" />
        <ellipse cx={66} cy={228} rx={22} ry={3.5} fill="#000" opacity={0.3} />

        {/* The dancer: two poses, swapping on the beat */}
        <g className="bob">
          <g className="poseA">
            <path d="M34 128 Q 34 110 44 104" stroke="#fff" strokeWidth={3} fill="none" opacity={0.25} strokeLinecap="round" />
            {limb([[60, 168], [54, 196], [50, 224]], pants, 7.5)}
            {limb([[72, 168], [82, 194], [88, 222]], pants, 7.5)}
            <ellipse cx={48} cy={225} rx={5} ry={2.6} fill="#fff" />
            <ellipse cx={90} cy={223} rx={5} ry={2.6} fill="#fff" />
            {limb([[57, 139], [46, 128]], hood, 6)}
            {limb([[46, 128], [40, 112]], skin, 4.5)}
            {limb([[75, 139], [86, 152]], hood, 6)}
            {limb([[86, 152], [96, 146]], skin, 4.5)}
          </g>
          <g className="poseB">
            <path d="M100 128 Q 100 110 90 104" stroke="#fff" strokeWidth={3} fill="none" opacity={0.25} strokeLinecap="round" />
            {limb([[60, 168], [52, 192], [44, 220]], pants, 7.5)}
            {limb([[72, 168], [74, 196], [76, 224]], pants, 7.5)}
            <ellipse cx={42} cy={221} rx={5} ry={2.6} fill="#fff" />
            <ellipse cx={78} cy={225} rx={5} ry={2.6} fill="#fff" />
            {limb([[57, 139], [46, 152]], hood, 6)}
            {limb([[46, 152], [38, 146]], skin, 4.5)}
            {limb([[75, 139], [86, 128]], hood, 6)}
            {limb([[86, 128], [94, 112]], skin, 4.5)}
          </g>
          <rect x={63} y={128} width={6} height={8} fill={skin} />
          <path d="M55 137 Q 66 131 77 137 L 79 168 Q 66 173 53 168 Z" fill={hood} />
          <path d="M70 135 Q 74 136 77 137 L 79 168 Q 75 170 71 170 Z" fill="#00bfa6" />
          <path d="M77 138 L 79 167" stroke="#fff" strokeWidth={0.8} opacity={0.7} />
          <path d="M63 139 V 148 M69 139 V 148" stroke="#fff" strokeWidth={0.8} />
          <circle cx={66} cy={124} r={8.5} fill={skin} />
          <path d="M57.5 123 Q 58 114 66 114 Q 74 114 74.5 123 Q 70 118 66 118 Q 61 118 57.5 123 Z" fill="#2b1055" />
          <circle cx={60} cy={114} r={4} fill="#2b1055" />
          <circle cx={63} cy={125} r={0.9} fill="#2b1055" />
          <circle cx={69} cy={125} r={0.9} fill="#2b1055" />
          <path d="M63.5 128.5 Q 66 130.5 68.5 128.5" stroke="#c9184a" strokeWidth={0.9} fill="none" strokeLinecap="round" />
          <path d="M73.6 119 A 8.5 8.5 0 0 1 73.6 129" stroke="#fff" strokeWidth={0.8} fill="none" opacity={0.8} />
        </g>
        <rect y={214} width={180} height={106} fill="#fff" className="flash" opacity={0.05} />
      </>
    );
  },
  city: ({ uid }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    const towers = [[0, 120, 20], [22, 100, 16], [40, 130, 24], [66, 92, 14], [82, 118, 22], [106, 104, 18], [126, 126, 26], [154, 110, 22]];
    // Each layer is drawn twice, 180 apart, and slides left by 180 on a loop.
    const twice = (f: (dx: number) => React.ReactNode) => (
      <>
        {f(0)}
        {f(180)}
      </>
    );
    return (
      <>
        <defs>
          <VGrad id={id("sky")} y1={64} y2={200} stops={[[0, "#0b0033"], [0.5, "#2a0a5e"], [0.85, "#7a1fa2"], [1, "#ff6d00"]]} />
          <VGrad id={id("cone")} y1={124} y2={200} stops={[[0, "#ffd166", 0.4], [1, "#ffd166", 0]]} />
          <HGrad id={id("pole")} stops={[[0, "#b8860b"], [0.4, "#ffd166"], [0.55, "#fff3b0"], [1, "#a77a0a"]]} />
          <pattern id={id("moquette")} width={8} height={8} patternUnits="userSpaceOnUse">
            <rect width={8} height={8} fill="#b5172c" />
            <path d="M0 4 L 4 0 L 8 4 L 4 8 Z" fill="#f4a261" opacity={0.35} />
            <circle cx={4} cy={4} r={1} fill="#2ec4b6" />
          </pattern>
          <clipPath id={id("win")}>
            <rect x={8} y={64} width={144} height={136} rx={10} />
          </clipPath>
        </defs>

        {/* Outside: the city slides by in three layers, far ones slower */}
        <g clipPath={url("win")}>
          <rect x={8} y={64} width={144} height={136} fill={url("sky")} />
          <g className="scroll1">
            {twice((dx) =>
              towers.map(([x, y, w], i) => (
                <g key={`${dx}-${i}`}>
                  <rect x={x + dx} y={y} width={w} height={200 - y} fill="#24104f" />
                  {Array.from({ length: Math.floor((200 - y) / 9) * 2 }, (_, j) =>
                    (i * 7 + j * 3) % 4 === 0 ? (
                      <rect key={j} x={x + dx + 3 + (j % 2) * (w / 2)} y={y + 5 + Math.floor(j / 2) * 9} width={2} height={2.6} fill="#ffd166" opacity={0.75} />
                    ) : null,
                  )}
                </g>
              )),
            )}
            <circle className="blink" cx={73} cy={90} r={1.4} fill="#ff4d6d" />
            <circle className="blink" cx={253} cy={90} r={1.4} fill="#ff4d6d" />
          </g>
          <g className="scroll2">
            {twice((dx) =>
              [20, 80, 140].map((x) => (
                <g key={`${dx}-${x}`}>
                  <circle cx={x + dx + 30} cy={178} r={16} fill="#1a0b3a" />
                  <path d={`M${x + dx - 14} 200 L ${x + dx - 2} 126 L ${x + dx + 6} 126 L ${x + dx + 18} 200 Z`} fill={url("cone")} />
                  <rect x={x + dx} y={124} width={2} height={76} fill="#3a2a5e" />
                  <Glow id={id(`lamp${dx}-${x}`)} cx={x + dx + 2} cy={125} r={12} color="#ffd166" o={0.9} />
                  <rect x={x + dx - 2} y={122} width={8} height={3} rx={1.5} fill="#ffe8a3" />
                </g>
              )),
            )}
          </g>
          <g className="scroll3">
            {twice((dx) =>
              [10, 70, 130].map((x) => <rect key={`${dx}-${x}`} x={x + dx} y={64} width={12} height={136} fill="#fff" opacity={0.06} />),
            )}
          </g>
          {/* The inside of the bus, faintly reflected: a strip light, and you */}
          <rect x={8} y={74} width={144} height={1.5} fill="#fff" opacity={0.14} />
          <ellipse cx={104} cy={150} rx={12} ry={15} fill="#fff" opacity={0.06} />
          <path d="M82 200 Q 84 170 104 168 Q 124 170 126 200 Z" fill="#fff" opacity={0.05} />
          <path d="M20 64 L 60 64 L 20 200 L 8 200 Z" fill="#fff" opacity={0.04} />
        </g>

        {/* The bus, rocking a little on the road */}
        <g className="bump">
          <rect x={0} y={0} width={180} height={64} fill="#1b2541" />
          <rect x={0} y={200} width={180} height={120} fill="#1b2541" />
          <rect x={0} y={64} width={8} height={136} fill="#1b2541" />
          <rect x={152} y={64} width={28} height={136} fill="#1b2541" />
          <rect x={8} y={64} width={144} height={136} rx={10} fill="none" stroke="#2b2d42" strokeWidth={8} />
          <rect x={12} y={68} width={136} height={128} rx={7} fill="none" stroke="#0d1020" strokeWidth={1.5} />
          <rect x={40} y={44} width={100} height={15} rx={2} fill="#050505" />
          <text x={90} y={55.2} textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize={8.5} fontWeight={700} fill="#ff9f1c" stroke="#ff9f1c" strokeWidth={2.4} strokeOpacity={0.25} paintOrder="stroke">
            NEXT: ELM ST
          </text>
          {/* Seat backs, in the usual pattern, with grab rails */}
          {[14, 76].map((x) => (
            <g key={x}>
              <path d={`M${x} 320 V 214 Q ${x} 204 ${x + 12} 204 H ${x + 40} Q ${x + 52} 204 ${x + 52} 214 V 320 Z`} fill={url("moquette")} />
              <path d={`M${x} 214 Q ${x} 204 ${x + 12} 204 H ${x + 40} Q ${x + 52} 204 ${x + 52} 214`} stroke="#000" strokeOpacity={0.3} strokeWidth={2} fill="none" />
              <path d={`M${x + 8} 206 Q ${x + 8} 198 ${x + 16} 198 H ${x + 36} Q ${x + 44} 198 ${x + 44} 206`} stroke="#cfd6e3" strokeWidth={2.5} fill="none" strokeLinecap="round" />
              <path d={`M${x + 16} 197.6 H ${x + 36}`} stroke="#fff" strokeWidth={0.8} />
            </g>
          ))}
          <rect x={133} y={0} width={5.5} height={320} fill={url("pole")} />
          <rect x={131} y={172} width={9.5} height={8} rx={2} fill="#e63946" />
          <Glow id={id("stop")} cx={135.75} cy={176} r={8} color="#ff4d6d" o={0.5} />
        </g>
      </>
    );
  },
  plant: ({ uid }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    const nodes: [number, number, number, number][] = [
      [73, 152, 20, 7],
      [75, 137, 18, 6.4],
      [74, 122, 16, 5.8],
      [74, 108, 13, 5],
      [74, 97, 10, 4],
    ];
    return (
      <>
        <defs>
          <VGrad id={id("wall")} y1={0} y2={320} stops={[[0, "#b5e48c"], [1, "#34a0a4"]]} />
          <VGrad id={id("sky")} y1={72} y2={196} stops={[[0, "#2ec4f1"], [1, "#caf0f8"]]} />
          <HGrad id={id("pot")} stops={[[0, "#b5452b"], [0.35, "#f4845f"], [1, "#9c3a22"]]} />
          <linearGradient id={id("leaf")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#74c69d" />
            <stop offset="1" stopColor="#1b4332" />
          </linearGradient>
          <clipPath id={id("win")}>
            <rect x={14} y={72} width={120} height={124} />
          </clipPath>
        </defs>

        <rect width={180} height={320} fill={url("wall")} />

        {/* Outside: thirty days and nights go by */}
        <g clipPath={url("win")}>
          <rect x={14} y={72} width={120} height={124} fill={url("sky")} />
          <g className="arc" style={{ animationDelay: "calc(var(--spd) * -4s)" }}>
            <Glow id={id("sun")} cx={74} cy={96} r={22} color="#fff36b" o={0.8} />
            <circle cx={74} cy={96} r={8} fill="#fff9c4" />
          </g>
          <rect x={14} y={72} width={120} height={124} fill="#0b1d51" className="night" />
          <g className="night">
            {[[24, 84], [44, 100], [108, 80], [124, 104], [90, 112], [60, 80]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={0.8} fill="#fff" />
            ))}
          </g>
          <g className="night">
            <g className="arc">
              <circle cx={74} cy={96} r={6.5} fill="#f1f5ff" />
              <circle cx={77} cy={94} r={5.5} fill="#0b1d51" />
            </g>
          </g>
          <path d="M14 196 V 180 H 34 V 170 H 52 V 184 H 70 V 176 H 92 V 196 Z" fill="#5e60ce" opacity={0.8} />
          <circle cx={118} cy={178} r={18} fill="#2d6a4f" />
          <circle cx={132} cy={170} r={14} fill="#40916c" />
        </g>

        {/* Window frame */}
        <rect x={14} y={72} width={120} height={124} fill="none" stroke="#fdf6ec" strokeWidth={6} />
        <rect x={72} y={72} width={4} height={124} fill="#fdf6ec" />
        <path d="M17 75 H 131" stroke="#d9cbb4" strokeWidth={1} />

        {/* Sill, and the patch of sun that crosses it */}
        <rect x={0} y={214} width={180} height={6} fill="#000" opacity={0.15} />
        <rect x={0} y={196} width={180} height={8} fill="#fdf6ec" />
        <rect x={0} y={204} width={180} height={10} fill="#e9dcc9" />
        <path className="sweep" d="M30 196 L 96 196 L 110 214 L 44 214 Z" fill="#fff6c2" />

        {/* The basil: a stem that grows, leaves that open in turn */}
        <g className="grow">
          <path d="M74 166 C 72 140 76 118 74 92" stroke="#2d6a4f" strokeWidth={2.6} fill="none" strokeLinecap="round" />
          {nodes.map(([x, y, l, w], i) =>
            [200, -20].map((a, j) => {
              const lf = leaf(x, y, a + (j ? -i * 4 : i * 4), l, w);
              return (
                <g key={`${i}-${j}`} className="pop" style={{ animationDelay: `calc(var(--spd) * ${r2(i * 0.55)}s)`, animationFillMode: "backwards" }}>
                  <path d={lf.d} fill={url("leaf")} />
                  <path d={lf.rib} stroke="#b7e4c7" strokeWidth={0.6} opacity={0.7} />
                </g>
              );
            }),
          )}
          <path d={leaf(74, 92, -90, 7, 3).d} fill="#95d5b2" />
        </g>

        {/* Terracotta pot */}
        <path d="M52 168 H 96 L 91 202 H 57 Z" fill={url("pot")} />
        <rect x={48} y={162} width={52} height={8} rx={1.5} fill="#f4845f" />
        <rect x={48} y={168} width={52} height={2} fill="#000" opacity={0.18} />
        <ellipse cx={74} cy={163.5} rx={22} ry={2.4} fill="#5a3825" />
        <ellipse cx={74} cy={203} rx={22} ry={2.5} fill="#000" opacity={0.2} />

        {/* The room darkens with the night, a little */}
        <g opacity={0.45}>
          <rect width={180} height={320} fill="#0b1d51" className="night" />
        </g>
      </>
    );
  },
  slime: ({ uid }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    const skin = "#ffcfa1";
    // One hand, reaching in from the top; the other is its mirror image.
    const hand = (m: (x: number) => number) => (
      <g className="press">
        <path d={`M${m(6)} 70 L ${m(34)} 102`} stroke={skin} strokeWidth={22} strokeLinecap="round" />
        <path d={`M${m(-6)} 56 L ${m(14)} 79`} stroke="#5f27cd" strokeWidth={26} strokeLinecap="round" />
        <path d={`M${m(8)} 82 L ${m(22)} 70`} stroke="#341f97" strokeWidth={3} strokeLinecap="round" />
        <ellipse cx={m(42)} cy={112} rx={16} ry={13} fill={skin} />
        <path d={`M${m(30)} 116 L ${m(32)} 128`} stroke={skin} strokeWidth={7} strokeLinecap="round" />
        <path d={`M${m(40)} 116 L ${m(46)} 140`} stroke={skin} strokeWidth={8} strokeLinecap="round" />
        <path d={`M${m(51)} 114 L ${m(56)} 140`} stroke={skin} strokeWidth={8} strokeLinecap="round" />
        <path d={`M${m(40)} 116 L ${m(46)} 140`} stroke="#e89a7a" strokeWidth={0.7} opacity={0.5} strokeDasharray="0 9 4 40" />
        <ellipse cx={m(46)} cy={139} rx={2.4} ry={1.8} fill="#ffd1dc" />
        <ellipse cx={m(56)} cy={139} rx={2.4} ry={1.8} fill="#ffd1dc" />
        <path d={`M${m(46)} 141 Q ${m(48)} 146 ${m(46)} 151`} stroke="#7ee8fa" strokeWidth={3} opacity={0.8} fill="none" strokeLinecap="round" />
        <path d={`M${m(56)} 141 Q ${m(58)} 146 ${m(56)} 151`} stroke="#7ee8fa" strokeWidth={3} opacity={0.8} fill="none" strokeLinecap="round" />
      </g>
    );
    return (
      <>
        <defs>
          <VGrad id={id("table")} y1={0} y2={320} stops={[[0, "#ff9ff3"], [1, "#f368e0"]]} />
          <radialGradient id={id("blob")} cx="0.42" cy="0.38">
            <stop offset="0" stopColor="#e0fbff" />
            <stop offset="0.35" stopColor="#7ee8fa" />
            <stop offset="0.75" stopColor="#48dbfb" />
            <stop offset="1" stopColor="#0abde3" />
          </radialGradient>
          <pattern id={id("grid")} width={10} height={10} patternUnits="userSpaceOnUse">
            <path d="M10 0 H 0 V 10" stroke="#fff" strokeOpacity={0.22} strokeWidth={0.6} fill="none" />
          </pattern>
        </defs>

        {/* A craft table, a cutting mat */}
        <rect width={180} height={320} fill={url("table")} />
        <rect x={2} y={78} width={176} height={184} rx={8} fill="#10ac84" />
        <rect x={2} y={78} width={176} height={184} rx={8} fill={url("grid")} />
        <path d="M2 128 H 178 M2 178 H 178 M2 228 H 178 M52 78 V 262 M102 78 V 262 M152 78 V 262" stroke="#fff" strokeOpacity={0.35} strokeWidth={0.9} />

        {/* The slime */}
        <ellipse cx={72} cy={194} rx={52} ry={9} fill="#000" opacity={0.22} />
        <g className="squish">
          <path d="M22 170 C 18 132 120 128 118 168 C 120 206 26 210 22 170 Z" fill={url("blob")} stroke="#0a9bbf" strokeOpacity={0.45} strokeWidth={1.2} />
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cx={34 + ((i * 29) % 74)} cy={150 + ((i * 13) % 36)} r={0.7 + (i % 3) * 0.4} fill={["#fff", "#feca57", "#ff6b6b", "#ff9ff3"][i % 4]} />
          ))}
          <path d="M40 152 C 52 138 82 136 98 146" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
          <ellipse cx={52} cy={150} rx={8} ry={4.5} fill="none" stroke="#fff" strokeWidth={1.6} opacity={0.9} />
          <circle cx={102} cy={160} r={1.6} fill="#fff" opacity={0.9} />
          <path d="M30 184 Q 70 200 110 182" stroke="#0a9bbf" strokeWidth={2} fill="none" opacity={0.35} />
          <ellipse cx={46} cy={146} rx={5} ry={2.4} fill="#0abde3" opacity={0.5} />
          <ellipse cx={94} cy={146} rx={5} ry={2.4} fill="#0abde3" opacity={0.5} />
        </g>

        {/* Two hands, pressing in */}
        {hand((x) => x)}
        {hand((x) => 140 - x)}

        {/* Sparkle */}
        {[[18, 98, 4], [126, 96, 3.5], [128, 226, 4.5], [14, 216, 3]].map(([x, y, s], i) => (
          <path key={i} className="flash" style={{ animationDelay: `${r2(i * -0.17)}s` }} d={sparkle(x, y, s)} fill="#fff" />
        ))}
      </>
    );
  },
  fact: ({ uid, text }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    return (
      <>
        <defs>
          <VGrad id={id("sea")} y1={0} y2={320} stops={[[0, "#48cae4"], [0.3, "#0096c7"], [0.7, "#023e8a"], [1, "#03045e"]]} />
          <VGrad id={id("ray")} y1={0} y2={260} stops={[[0, "#fff", 0.35], [1, "#fff", 0]]} />
          <radialGradient id={id("body")} cx="0.38" cy="0.32">
            <stop offset="0" stopColor="#ff8fc0" />
            <stop offset="0.55" stopColor="#ff006e" />
            <stop offset="1" stopColor="#a3004d" />
          </radialGradient>
        </defs>

        <rect width={180} height={320} fill={url("sea")} />
        {/* Light from the surface */}
        {[[30, 52, 90, 50], [70, 86, 130, 96], [110, 124, 170, 140], [-10, 8, 40, 0]].map(([a, b, c, d], i) => (
          <path key={i} className="ray" style={{ animationDelay: `${r2(i * -1.3)}s` }} d={`M${a} 0 L ${b} 0 L ${c} 260 L ${d} 260 Z`} fill={url("ray")} />
        ))}
        {/* Drifting specks */}
        <g className="drift2">
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={(i * 47) % 180} cy={50 + ((i * 61) % 250)} r={0.5 + (i % 3) * 0.3} fill="#fff" opacity={0.5} />
          ))}
        </g>
        {/* Kelp at the edges */}
        {[[10, 0], [168, 1]].map(([x, k]) => (
          <g key={x} className="sway" style={{ animationDelay: `${k * -1.1}s` }}>
            <path d={`M${x} 320 C ${x - 8} 270 ${x + 8} 220 ${x - 2} 140`} stroke="#2d6a4f" strokeWidth={4} fill="none" strokeLinecap="round" />
            {[290, 260, 230, 200, 170].map((y, i) => (
              <path key={y} d={leaf(x, y, i % 2 ? -40 : 220, 14, 4).d} fill={i % 2 ? "#40916c" : "#52b788"} />
            ))}
          </g>
        ))}
        <path d="M0 300 Q 50 288 100 298 T 180 294 V 320 H 0 Z" fill="#0b2545" />

        {/* The octopus */}
        <g className="bob">
          {Array.from({ length: 8 }, (_, i) => {
            const a = ((i - 3.5) / 3.5) * 1.4;
            const sx = 58 + i * 6.2;
            const p = [sx, 124, sx + a * 12, 148, sx - a * 4, 164, sx + a * 16, 180];
            return (
              <g key={i} className="sway" style={{ animationDelay: `${r2(i * -0.3)}s`, transformOrigin: "top center" }}>
                <path d={`M${p.map(r2).join(" ").replace(/^(\S+ \S+) /, "$1 C ")} q ${r2(a * 6)} 6 ${r2(a * 2)} 10`} stroke="#d1005a" strokeWidth={6} fill="none" strokeLinecap="round" />
                {[0.3, 0.45, 0.6, 0.75, 0.9].map((t) => {
                  const [x, y] = bez(p, t);
                  return <circle key={t} cx={r2(x - a * 1.4)} cy={r2(y)} r={1.1} fill="#ffc2d9" />;
                })}
              </g>
            );
          })}
          <path d="M50 112 C 44 68 116 68 110 112 C 108 134 52 134 50 112 Z" fill={url("body")} />
          {[[62, 98, 2.2], [98, 92, 1.8], [72, 82, 1.4], [104, 108, 1.6], [56, 116, 1.4]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#c9184a" opacity={0.5} />
          ))}
          <path d="M60 84 Q 66 75 78 74" stroke="#fff" strokeWidth={2.2} fill="none" opacity={0.45} strokeLinecap="round" />
          {/* Three hearts, glowing through */}
          <Glow id={id("hearts")} cx={80} cy={94} r={20} color="#ffe3ee" o={0.6} />
          {[[70, 96], [80, 89], [90, 96]].map(([x, y], i) => (
            <path key={i} className="pulse" style={{ animationDelay: `${r2(i * -0.33)}s` }} d={heart(x, y, 3.2)} fill="#fff0f6" />
          ))}
          {[68, 92].map((x) => (
            <g key={x}>
              <path d={`M${x - 7} 113 Q ${x} 107 ${x + 7} 113`} stroke="#a3004d" strokeWidth={1.6} fill="none" strokeLinecap="round" />
              <ellipse cx={x} cy={117} rx={6} ry={5.5} fill="#fff" />
              <rect x={x - 3.6} y={115.8} width={7.2} height={2.6} rx={1.2} fill="#111" />
              <circle cx={x + 2} cy={115} r={1} fill="#fff" />
            </g>
          ))}
        </g>
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} className="rise" style={{ animationDelay: `${r2(i * -0.55)}s` }} cx={96 + (i % 2) * 6} cy={78 - i * 4} r={1.6 + (i % 2)} fill="none" stroke="#caf0f8" strokeWidth={0.8} />
        ))}

        <foreignObject x={14} y={208} width={152} height={90}>
          <p style={{ color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 17, lineHeight: 1.15, textAlign: "center", margin: 0, textShadow: "0 1px 6px rgba(3,4,94,.6)" }}>{text}</p>
        </foreignObject>
      </>
    );
  },
  skate: ({ uid }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    const limb = (pts: number[][], c: string, w: number) => (
      <path d={`M${pts.map((p) => p.join(" ")).join(" L ")}`} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    );
    const skin = "#c68642";
    return (
      <>
        <defs>
          <VGrad id={id("sky")} y1={0} y2={192} stops={[[0, "#00bbf9"], [0.45, "#8ecae6"], [0.8, "#ffd166"], [1, "#f8961e"]]} />
          <VGrad id={id("ground")} y1={190} y2={320} stops={[[0, "#e9d8c4"], [1, "#b8a99a"]]} />
          <radialGradient id={id("canopy")} cx="0.7" cy="0.3">
            <stop offset="0" stopColor="#95d5b2" />
            <stop offset="0.5" stopColor="#52b788" />
            <stop offset="1" stopColor="#1b4332" />
          </radialGradient>
          <pattern id={id("mesh")} width={5} height={5} patternUnits="userSpaceOnUse">
            <path d="M0 0 L 5 5 M5 0 L 0 5" stroke="#4a4e69" strokeWidth={0.5} />
          </pattern>
        </defs>

        <rect width={180} height={192} fill={url("sky")} />
        <Glow id={id("sun")} cx={150} cy={168} r={70} color="#fff3b0" o={0.85} />
        <circle cx={150} cy={168} r={10} fill="#fff8d6" />
        <path d="M0 176 Q 30 160 60 170 Q 96 156 130 168 Q 160 160 180 170 V 192 H 0 Z" fill="#7aa6c2" opacity={0.6} />

        {/* Trees, catching the low sun */}
        {[14, 46, 112, 164].map((x, i) => (
          <g key={x} className="sway" style={{ animationDelay: `${r2(i * -0.7)}s` }}>
            <rect x={x - 1.75} y={146} width={3.5} height={46} fill="#5e3b26" />
            <circle cx={x - 8} cy={146} r={13} fill={url("canopy")} />
            <circle cx={x + 8} cy={144} r={12} fill={url("canopy")} />
            <circle cx={x} cy={134} r={14} fill={url("canopy")} />
          </g>
        ))}

        {/* Fence */}
        <rect x={0} y={172} width={180} height={20} fill={url("mesh")} opacity={0.6} />
        <path d="M0 172 H 180" stroke="#4a4e69" strokeWidth={1.4} />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={i * 24 + 4} y={170} width={1.8} height={22} fill="#4a4e69" />
        ))}

        {/* The plaza, in perspective, warm from the sun */}
        <rect y={190} width={180} height={130} fill={url("ground")} />
        {Array.from({ length: 9 }, (_, i) => {
          const x = -120 + i * 50;
          return <path key={i} d={`M${r2(90 + (x - 90) * 0.235)} 190 L ${x} 320`} stroke="#9c8b7a" strokeWidth={0.6} opacity={0.6} />;
        })}
        {[205, 228, 262, 310].map((y) => (
          <path key={y} d={`M0 ${y} H 180`} stroke="#9c8b7a" strokeWidth={0.6} opacity={0.5} />
        ))}
        <Glow id={id("wash")} cx={150} cy={200} r={90} color="#ffd166" o={0.35} />

        {/* A ledge */}
        <path d="M100 218 L 140 218 L 160 230 L 120 230 Z" fill="#000" opacity={0.15} />
        <path d="M96 196 L 136 196 L 140 202 L 100 202 Z" fill="#e6ddd3" />
        <rect x={100} y={202} width={40} height={16} fill="#a89a8c" />
        <path d="M100 202 H 140" stroke="#fff" strokeWidth={0.8} opacity={0.8} />

        {/* Speed lines */}
        {[186, 200, 214].map((y, i) => (
          <path key={y} className="blink" style={{ animationDelay: `${r2(i * -0.3)}s` }} d={`M${4 + i * 3} ${y} H ${22 + i * 3}`} stroke="#fff" strokeWidth={1.2} strokeLinecap="round" opacity={0.7} />
        ))}

        {/* The skater: rolls, pops, lands; the board's shadow stays on the ground */}
        <ellipse className="shadow" cx={54} cy={235} rx={22} ry={2.6} fill="#000" />
        <g className="hop">
          <path d="M30 222 Q 32 228 38 228 H 70 Q 76 228 79 221" stroke="#1a1a1a" strokeWidth={3.6} fill="none" strokeLinecap="round" />
          <circle cx={38} cy={231} r={2.8} fill="#ff006e" />
          <circle cx={70} cy={231} r={2.8} fill="#ff006e" />
          <circle cx={38} cy={231} r={0.9} fill="#fff" />
          <circle cx={70} cy={231} r={0.9} fill="#fff" />
          {limb([[50, 196], [40, 210], [42, 223]], "#264653", 6)}
          {limb([[57, 196], [67, 208], [65, 223]], "#264653", 6)}
          <ellipse cx={41} cy={224.5} rx={5} ry={2.2} fill="#f1f1f1" />
          <ellipse cx={66} cy={224.5} rx={5} ry={2.2} fill="#f1f1f1" />
          {limb([[47, 177], [36, 184]], "#e76f51", 5)}
          {limb([[36, 184], [26, 180]], skin, 3.6)}
          {limb([[62, 177], [74, 170]], "#e76f51", 5)}
          {limb([[74, 170], [84, 174]], skin, 3.6)}
          <path d="M46 197 L 45 176 Q 55 168 64 176 L 61 198 Z" fill="#e76f51" />
          <path d="M57 172 Q 62 173 64 176 L 61 198 L 56 198 Z" fill="#c4553b" />
          <path d="M64 176 L 61.5 197" stroke="#ffd166" strokeWidth={0.8} opacity={0.9} />
          <rect x={53} y={167} width={4} height={5} fill={skin} />
          <circle cx={55} cy={162} r={7.5} fill={skin} />
          <path d="M47.5 161 Q 48 153.5 55.5 153.5 Q 62 154 62.5 160 Z" fill="#264653" />
          <path d="M48 159 L 42 160.5" stroke="#264653" strokeWidth={2.4} strokeLinecap="round" />
          <circle cx={59} cy={162} r={0.9} fill="#1a1a1a" />
          <path d="M62.3 158 A 7.5 7.5 0 0 1 61 167" stroke="#ffd166" strokeWidth={0.8} fill="none" />
        </g>
      </>
    );
  },
  ocean: ({ uid }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    return (
      <>
        <defs>
          <VGrad id={id("sky")} y1={0} y2={122} stops={[[0, "#48cae4"], [0.45, "#a2d2ff"], [0.75, "#ffc8dd"], [1, "#ffd6a5"]]} />
          <VGrad id={id("sea")} y1={120} y2={152} stops={[[0, "#0077b6"], [0.6, "#48cae4"], [1, "#90e0ef"]]} />
          <VGrad id={id("sand")} y1={150} y2={320} stops={[[0, "#c99e74"], [0.25, "#e2bf91"], [1, "#f4d6a0"]]} />
          <VGrad id={id("mirror")} y1={150} y2={196} stops={[[0, "#ffc8dd", 0.55], [1, "#ffc8dd", 0]]} />
          <VGrad id={id("pool")} y1={186} y2={232} stops={[[0, "#bde0fe"], [1, "#90e0ef"]]} />
          <radialGradient id={id("crab")} cx="0.4" cy="0.35">
            <stop offset="0" stopColor="#ff8787" />
            <stop offset="1" stopColor="#c1121f" />
          </radialGradient>
        </defs>

        {/* Dawn sky, a low hazy sun */}
        <rect width={180} height={122} fill={url("sky")} />
        <Glow id={id("sun")} cx={118} cy={114} r={52} color="#fff1c1" o={0.9} />
        <circle cx={118} cy={114} r={10} fill="#fff8e1" />
        <rect y={108} width={180} height={1.2} fill="#ffafcc" opacity={0.5} />
        <rect y={113.5} width={180} height={1} fill="#ffafcc" opacity={0.4} />
        <g className="drift">
          <ellipse cx={40} cy={64} rx={34} ry={3} fill="#ffe5ec" opacity={0.7} />
          <ellipse cx={130} cy={78} rx={28} ry={2.6} fill="#ffe5ec" opacity={0.6} />
        </g>
        <g className="slow">
          <Bird x={30} y={92} />
          <Bird x={44} y={86} s={0.8} d={-0.25} />
        </g>
        <g className="drift2">
          <Bird x={88} y={100} s={0.45} d={-0.1} />
        </g>

        {/* The sea, pulled back; glitter under the sun */}
        <rect y={120} width={180} height={32} fill={url("sea")} />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} className="flash" style={{ animationDelay: `${r2(i * -0.13)}s` }} x={r2(118 - (6 - i * 0.6) + ((i % 2) * 2 - 1) * 2)} y={123 + i * 4} width={r2(12 - i * 1.2)} height={1} fill="#fff8e1" />
        ))}
        {[128, 136, 144].map((y, i) => (
          <path key={y} className="wave" style={{ animationDelay: `${r2(i * -0.8)}s` }} d={`M-20 ${y} Q 20 ${y - 2} 60 ${y} T 140 ${y} T 220 ${y}`} stroke="#caf0f8" strokeWidth={0.8} fill="none" opacity={0.6} />
        ))}

        {/* Wet sand, holding the sky */}
        <rect y={150} width={180} height={170} fill={url("sand")} />
        <rect y={150} width={180} height={46} fill={url("mirror")} />
        <ellipse cx={118} cy={172} rx={6} ry={20} fill="#fff1c1" opacity={0.45} />
        <g className="wave">
          <path d="M-20 152 Q 10 146 40 152 T 100 152 T 160 152 T 220 152" stroke="#fff" strokeWidth={2.4} fill="none" />
          <path d="M-20 155 Q 14 151 44 155 T 104 155 T 164 155 T 224 155" stroke="#fff" strokeWidth={0.8} fill="none" opacity={0.5} />
        </g>
        {[204, 212, 240, 248].map((y, i) => (
          <path key={y} d={`M${i % 2 ? 60 : 0} ${y} q 6 -2 12 0 t 12 0 t 12 0 t 12 0 t 12 0`} stroke="#c9a27a" strokeWidth={0.8} fill="none" opacity={0.5} />
        ))}

        {/* Tide pools */}
        {[[42, 196, 26, 6.5], [104, 226, 20, 5.5]].map(([x, y, rx, ry], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={rx + 1.5} ry={ry + 1.2} fill="#b08968" opacity={0.5} />
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={url("pool")} />
            <ellipse cx={x - rx * 0.3} cy={y - ry * 0.3} rx={rx * 0.4} ry={1} fill="#fff" opacity={0.7} />
            <ellipse className="ripple" style={{ animationDelay: `${i * -1.3}s` }} cx={x + 4} cy={y} rx={rx * 0.5} ry={ry * 0.5} fill="none" stroke="#fff" strokeWidth={0.6} />
          </g>
        ))}

        {/* Footprints to the water's edge, and a few shells */}
        {Array.from({ length: 8 }, (_, i) => {
          const t = i / 7;
          const s = 1 - t * 0.5;
          return <ellipse key={i} cx={r2(14 + t * 52 + (i % 2 ? 4 : -4) * s)} cy={r2(238 - t * 76)} rx={r2(2.4 * s)} ry={r2(4 * s)} fill="#a07850" opacity={0.5} />;
        })}
        {[[64, 236], [126, 204], [88, 182]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} l -2.4 -3 a 3 3 0 0 1 4.8 0 Z`} fill="#ffcad4" />
        ))}

        {/* A gull, standing */}
        <g>
          <path d="M18 172 L 17 180 M22 172 L 23 180" stroke="#f4a261" strokeWidth={0.9} />
          <ellipse cx={20} cy={168} rx={7} ry={4.2} fill="#fff" />
          <path d="M13 167 Q 20 163 25 168 L 16 170 Z" fill="#adb5bd" />
          <path d="M11 167 L 15 166" stroke="#343a40" strokeWidth={1.6} strokeLinecap="round" />
          <g className="bob2">
            <circle cx={26.5} cy={163} r={3} fill="#fff" />
            <path d="M29 163 L 33 164" stroke="#f4a261" strokeWidth={1.2} strokeLinecap="round" />
            <circle cx={27.4} cy={162.4} r={0.6} fill="#111" />
          </g>
        </g>

        {/* A crab, scuttling sideways */}
        <g className="walk">
          <ellipse cx={80} cy={215} rx={10} ry={2} fill="#000" opacity={0.15} />
          <path d="M73 210 l -6 -3 M73 213 l -7 1 M74 215 l -5 4 M87 210 l 6 -3 M87 213 l 7 1 M86 215 l 5 4" stroke="#c1121f" strokeWidth={1.4} strokeLinecap="round" />
          <circle cx={70} cy={203} r={3} fill="#e63946" />
          <circle cx={90} cy={203} r={3} fill="#e63946" />
          <path d="M70 201 l 2 1 M90 201 l -2 1" stroke="#7a0a12" strokeWidth={0.8} />
          <ellipse cx={80} cy={210} rx={8} ry={5.5} fill={url("crab")} />
          <path d="M77 206 V 203 M83 206 V 203" stroke="#c1121f" strokeWidth={0.9} />
          <circle cx={77} cy={202.6} r={1.2} fill="#111" />
          <circle cx={83} cy={202.6} r={1.2} fill="#111" />
          <circle cx={77.4} cy={202.2} r={0.4} fill="#fff" />
          <circle cx={83.4} cy={202.2} r={0.4} fill="#fff" />
        </g>
      </>
    );
  },
  workout: ({ uid }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    const skin = "#8d5524";
    const limb = (pts: number[][], c: string, w: number) => (
      <path d={`M${pts.map((p) => p.join(" ")).join(" L ")}`} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    );
    // Shared by both poses: head, top and shorts, at a given height.
    const body = (dy: number) => (
      <>
        <rect x={77.5} y={165 + dy} width={5} height={5} fill={skin} />
        <path d={`M71 ${170 + dy} Q 80 ${166 + dy} 89 ${170 + dy} L 88 ${190 + dy} H 72 Z`} fill="#111" />
        <path d={`M72 ${189 + dy} H 88 L 89 ${198 + dy} H 71 Z`} fill="#3a0ca3" />
        <circle cx={80} cy={159 + dy} r={7} fill={skin} />
        <path d={`M73 ${158 + dy} Q 73 ${150 + dy} 80 ${150 + dy} Q 87 ${150 + dy} 87 ${158 + dy} Q 84 ${154 + dy} 80 ${154 + dy} Q 76 ${154 + dy} 73 ${158 + dy} Z`} fill="#1a1a1a" />
        <path d={`M86.5 ${155 + dy} A 7 7 0 0 1 86 ${163 + dy}`} stroke="#fff3c4" strokeWidth={0.8} fill="none" />
      </>
    );
    return (
      <>
        <defs>
          <VGrad id={id("wall")} y1={0} y2={214} stops={[[0, "#ff0054"], [0.55, "#ff5400"], [1, "#ffbd00"]]} />
          <VGrad id={id("floor")} y1={214} y2={320} stops={[[0, "#a0522d"], [1, "#5e2f12"]]} />
          <VGrad id={id("view")} y1={84} y2={150} stops={[[0, "#8ecae6"], [1, "#fff1c1"]]} />
          <linearGradient id={id("shaft")} x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity={0.4} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* A living room: window, a picture, the couch */}
        <rect width={180} height={214} fill={url("wall")} />
        <rect x={8} y={84} width={38} height={66} fill={url("view")} />
        <rect x={8} y={84} width={38} height={66} fill="none" stroke="#fff" strokeWidth={3} />
        <path d="M27 84 V 150 M8 117 H 46" stroke="#fff" strokeWidth={2} />
        <rect x={104} y={92} width={30} height={26} fill="#fee440" stroke="#fff" strokeWidth={2} />
        <circle cx={114} cy={104} r={5} fill="#ff006e" />
        <path d="M106 116 L 118 106 L 132 116 Z" fill="#3a86ff" />
        <rect x={100} y={172} width={90} height={34} rx={6} fill="#3a0ca3" />
        <rect x={104} y={176} width={30} height={22} rx={4} fill="#4cc9f0" opacity={0.35} />
        <rect x={96} y={186} width={10} height={30} rx={4} fill="#2b0a87" />
        <rect x={100} y={204} width={90} height={14} rx={3} fill="#2b0a87" />
        <rect x={138} y={176} width={16} height={14} rx={3} fill="#fee440" />

        {/* Floor, light from the window, the mat */}
        <rect y={214} width={180} height={106} fill={url("floor")} />
        {Array.from({ length: 10 }, (_, i) => {
          const x = -60 + i * 34;
          return <path key={i} d={`M${r2(90 + (x - 90) * 0.4)} 214 L ${x} 320`} stroke="#000" strokeOpacity={0.2} strokeWidth={0.7} />;
        })}
        <path d="M8 150 L 46 150 L 116 240 L 36 240 Z" fill={url("shaft")} />
        <path d="M44 218 L 116 218 L 126 238 L 34 238 Z" fill="#3a86ff" />
        <path d="M44 218 L 116 218" stroke="#8ecae6" strokeWidth={1} />
        <path d="M34 238 L 126 238 L 126 241 L 34 241 Z" fill="#1d4ed8" />
        <g>
          <rect x={118} y={226} width={16} height={3} rx={1.5} fill="#adb5bd" />
          <rect x={116} y={223} width={4} height={9} rx={1.5} fill="#343a40" />
          <rect x={132} y={223} width={4} height={9} rx={1.5} fill="#343a40" />
        </g>

        {/* The timer: a ring that empties over the minute */}
        <Glow id={id("ring")} cx={80} cy={118} r={36} color="#fff" o={0.3} />
        <circle cx={80} cy={118} r={24} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={5} />
        <circle className="count" cx={80} cy={118} r={24} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="151" strokeLinecap="round" transform="rotate(-90)" />
        {["60", "45", "30", "15"].map((n, i) => (
          <text
            key={n}
            className="cap4"
            style={{ animationDelay: `calc(var(--spd) * ${-10 + i * 2.5}s)` }}
            x={80}
            y={125}
            textAnchor="middle"
            fontSize={20}
            fontWeight={900}
            fill="#fff"
            fontFamily={SANS}
          >
            {n}
          </text>
        ))}

        {/* Someone doing squats: standing, then down */}
        <ellipse cx={80} cy={232} rx={16} ry={2.6} fill="#000" opacity={0.3} />
        <g className="slowA">
          {limb([[75, 196], [74, 213], [73, 229]], skin, 5.5)}
          {limb([[85, 196], [86, 213], [87, 229]], skin, 5.5)}
          {body(0)}
          {limb([[72, 172], [69, 184], [70, 195]], skin, 3.8)}
          {limb([[88, 172], [91, 184], [90, 195]], skin, 3.8)}
        </g>
        <g className="slowB">
          {limb([[75, 208], [65, 214], [71, 229]], skin, 5.5)}
          {limb([[85, 208], [95, 214], [89, 229]], skin, 5.5)}
          {body(12)}
          {limb([[72, 184], [75, 193], [80, 194]], skin, 3.8)}
          {limb([[88, 184], [85, 193], [80, 194]], skin, 3.8)}
        </g>
        <ellipse cx={72} cy={230} rx={4} ry={1.8} fill="#f1f1f1" />
        <ellipse cx={88} cy={230} rx={4} ry={1.8} fill="#f1f1f1" />
      </>
    );
  },
  dog: ({ uid }) => {
    const id = (n: string) => `${n}-${uid}`;
    const url = (n: string) => `url(#${n}-${uid})`;
    const cream = "#f3d2a4";
    return (
      <>
        <defs>
          <VGrad id={id("wall")} y1={0} y2={214} stops={[[0, "#fee440"], [1, "#f15bb5"]]} />
          <VGrad id={id("floor")} y1={214} y2={320} stops={[[0, "#d08c54"], [1, "#7a4a22"]]} />
          <radialGradient id={id("fur")} cx="0.4" cy="0.3">
            <stop offset="0" stopColor="#e0954f" />
            <stop offset="1" stopColor="#9a4f1f" />
          </radialGradient>
          <radialGradient id={id("knob")} cx="0.35" cy="0.35">
            <stop offset="0" stopColor="#fff3b0" />
            <stop offset="1" stopColor="#c9971c" />
          </radialGradient>
          <radialGradient id={id("under")}>
            <stop offset="0" stopColor="#fff6c2" stopOpacity={0.9} />
            <stop offset="1" stopColor="#fff6c2" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* The hall */}
        <rect width={180} height={214} fill={url("wall")} />
        <rect y={170} width={180} height={44} fill="#fff" opacity={0.16} />
        <rect y={167} width={180} height={3} fill="#fff" opacity={0.5} />

        {/* The front door, light showing under it */}
        <rect x={94} y={60} width={58} height={154} fill="#fff" opacity={0.7} />
        <rect x={98} y={64} width={50} height={150} fill="#9b5de5" />
        <rect x={104} y={74} width={38} height={62} rx={2} fill="#a66ef0" stroke="#7b3fc4" strokeWidth={1.6} />
        <rect x={104} y={146} width={38} height={58} rx={2} fill="#a66ef0" stroke="#7b3fc4" strokeWidth={1.6} />
        <circle cx={105} cy={142} r={3.2} fill={url("knob")} />
        <rect x={98} y={211.5} width={50} height={2.5} fill="#fff6c2" />
        <ellipse className="pulse" cx={123} cy={217} rx={34} ry={6} fill={url("under")} />

        {/* Hooks, a cap, the leash */}
        <rect x={8} y={88} width={46} height={6} rx={1} fill="#8b5a2b" />
        <circle cx={22} cy={94} r={1.4} fill="#adb5bd" />
        <circle cx={42} cy={94} r={1.4} fill="#adb5bd" />
        <path d="M34 96 Q 42 86 50 96 Z" fill="#00bbf9" />
        <path d="M34 96 H 54" stroke="#0077b6" strokeWidth={1.4} />
        <g className="swing" style={{ transformOrigin: "50% 0%" }}>
          <path d="M22 94 C 18 120 30 132 24 154" stroke="#e63946" strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <ellipse cx={24} cy={160} rx={4} ry={6} fill="none" stroke="#e63946" strokeWidth={2.5} />
          <rect x={22} y={150} width={4} height={4} rx={1} fill="#adb5bd" />
        </g>

        {/* Floor and rug */}
        <rect y={214} width={180} height={106} fill={url("floor")} />
        {Array.from({ length: 10 }, (_, i) => {
          const x = -60 + i * 34;
          return <path key={i} d={`M${r2(90 + (x - 90) * 0.4)} 214 L ${x} 320`} stroke="#000" strokeOpacity={0.18} strokeWidth={0.7} />;
        })}
        <ellipse cx={62} cy={236} rx={56} ry={10} fill="#00bbf9" />
        <ellipse cx={62} cy={236} rx={48} ry={7.5} fill="none" stroke="#fee440" strokeWidth={1.5} strokeDasharray="4 2" />
        <ellipse cx={62} cy={236} rx={34} ry={4} fill="#000" opacity={0.25} />

        {/* The dog, who heard it */}
        <g className="bounce">
          <path className="wag" style={{ transformOrigin: "100% 100%" }} d="M38 222 C 26 222 18 212 20 200" stroke="#b5651d" strokeWidth={6} fill="none" strokeLinecap="round" />
          <ellipse cx={50} cy={214} rx={22} ry={18} fill={url("fur")} />
          <ellipse cx={40} cy={232} rx={9} ry={4} fill={cream} />
          <path d="M44 200 C 50 176 78 170 86 190 C 90 206 84 226 74 232 L 52 232 Z" fill={url("fur")} />
          <path d="M72 186 C 82 190 84 210 76 226 C 70 214 68 198 72 186 Z" fill={cream} />
          <path d="M70 212 V 232 M81 212 L 82 232" stroke="#c0743a" strokeWidth={7} strokeLinecap="round" />
          <ellipse cx={70} cy={234} rx={5} ry={3} fill={cream} />
          <ellipse cx={83} cy={234} rx={5} ry={3} fill={cream} />
          <path d="M68 178 Q 80 187 91 178" stroke="#e63946" strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={80} cy={187} r={2.6} fill="#ffd166" />
          <circle cx={79.2} cy={186.2} r={0.8} fill="#fff" />
          {/* Head: tilted, ears up */}
          <g className="tilt">
            <path className="perk" style={{ transformOrigin: "50% 0%" }} d="M70 150 C 62 152 60 170 66 176 C 72 172 74 160 70 150 Z" fill="#7a3b12" />
            <path className="perk" style={{ transformOrigin: "50% 100%", animationDelay: "-0.3s" }} d="M86 148 C 88 138 98 138 97 150 C 93 151 89 150 86 148 Z" fill="#7a3b12" />
            <circle cx={82} cy={160} r={15} fill={url("fur")} />
            <path d="M84 146 Q 88 156 86 164 Q 83 156 80 147 Z" fill={cream} opacity={0.8} />
            <ellipse cx={94} cy={168} rx={10} ry={7} fill={cream} />
            <ellipse cx={102} cy={165} rx={3.4} ry={2.6} fill="#1a1a1a" />
            <ellipse cx={101} cy={164} rx={1.1} ry={0.7} fill="#fff" opacity={0.8} />
            <path d="M96 172 Q 99 176 103 172" stroke="#1a1a1a" strokeWidth={1.2} fill="none" strokeLinecap="round" />
            <ellipse cx={99.5} cy={176} rx={2} ry={2.6} fill="#ff6b9d" />
            <circle cx={82} cy={157} r={2.6} fill="#1a1a1a" />
            <circle cx={92} cy={156} r={2.4} fill="#1a1a1a" />
            <circle cx={82.8} cy={156.2} r={0.8} fill="#fff" />
            <circle cx={92.7} cy={155.2} r={0.75} fill="#fff" />
            <ellipse cx={81} cy={152} rx={2} ry={1.2} fill={cream} />
            <ellipse cx={92} cy={151} rx={1.8} ry={1.1} fill={cream} />
          </g>
        </g>
      </>
    );
  },
};

const captions: Record<SceneKind, { lines: string[]; y?: number }> = {
  sunset: { lines: ["wait for it", "every single night", "🌅"] },
  pasta: { lines: ["step 1: boil water", "step 2: butter. lots.", "step 3: you're done", "no really, that's it"] },
  rain: { lines: ["10 minutes", "no talking", "just rain"] },
  dance: { lines: ["attempt #14", "harder than it looks", "ok I'm close"] },
  city: { lines: ["the 2am bus home", "me and the driver"] },
  plant: { lines: ["day 1", "day 12", "day 21", "day 30 🌿"] },
  slime: { lines: ["*squish*", "the sound 😮‍💨", "*squish*"] },
  fact: { lines: ["fact #47", "this changed me"], y: 40 },
  skate: { lines: ["first try", "47th try", "LANDED IT 🛹"] },
  ocean: { lines: ["low tide, 6:40am", "late for something"] },
  workout: { lines: ["one minute", "you can do a minute", "almost", "done. see?"] },
  dog: { lines: ["me: *whispers* walk", "him:", "😂😂😂"] },
};

/** One scene. `cuts` adds jump-cut zooms, as fast-edited clips have. Captions sit above the cuts, as text overlays do. */
export function Scene({ kind, uid, text, cuts }: { kind: SceneKind; uid: string; text?: string; cuts?: boolean }) {
  return (
    <svg viewBox="0 0 180 320" preserveAspectRatio="xMidYMid slice" className="sc absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <filter id={`grain-${uid}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={3} />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0" />
        </filter>
        <radialGradient id={`vig-${uid}`} cx="50%" cy="45%" r="75%">
          <stop offset="0.55" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.45} />
        </radialGradient>
        <linearGradient id={`leak-${uid}`} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#ffb347" stopOpacity={0.28} />
          <stop offset="0.4" stopColor="#ff6ec7" stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* A hand holds the camera: it never stays quite still. */}
      <g className="handheld">
        <g className={cuts ? "cuts" : undefined}>{scenes[kind]({ uid, text })}</g>
      </g>
      {/* What a phone camera adds: a warm light leak, darker corners, grain. */}
      <rect width={180} height={320} fill={`url(#leak-${uid})`} />
      <rect width={180} height={320} fill={`url(#vig-${uid})`} />
      <rect className="grain" x={-10} y={-10} width={200} height={340} filter={`url(#grain-${uid})`} opacity={0.16} />
      <Captions lines={captions[kind].lines} y={captions[kind].y} />
    </svg>
  );
}
