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
.sc .poseA  { animation: sc-blink calc(var(--spd) * 1s) steps(2) infinite; }
.sc .poseB  { animation: sc-blink calc(var(--spd) * 1s) steps(2) infinite reverse; }
.sc .daynight { animation: sc-dn calc(var(--spd) * 8s) ease-in-out infinite; }
.sc .cuts   { animation: sc-cuts  2.4s steps(1) infinite; transform-origin: center; }
.sc .handheld { animation: sc-hand calc(var(--spd) * 5s) ease-in-out infinite alternate; transform-origin: center; }
.sc .grain  { animation: sc-grain .4s steps(3) infinite; }
.sc .cap2 { opacity: 0; animation: sc-cap2 calc(var(--spd) * 5s) linear infinite; }
.sc .cap3 { opacity: 0; animation: sc-cap3 calc(var(--spd) * 7.5s) linear infinite; }
.sc .cap4 { opacity: 0; animation: sc-cap4 calc(var(--spd) * 10s) linear infinite; }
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
@media (prefers-reduced-motion: reduce) { .sc * { animation-play-state: paused !important; } }
`;

type P = { uid: string; text?: string };

/** Rounded, so server and browser print the same path. */
const r2 = (v: number) => Math.round(v * 100) / 100;

const SANS = "ui-sans-serif, system-ui, -apple-system, sans-serif";

function Bg({ uid, a, b, c }: { uid: string; a: string; b: string; c?: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={a} />
          {c ? <stop offset="0.55" stopColor={c} /> : null}
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width={180} height={320} fill={`url(#bg-${uid})`} />
    </>
  );
}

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

const scenes: Record<SceneKind, (p: P) => React.ReactNode> = {
  sunset: ({ uid }) => (
    <>
      <Bg uid={uid} a="#ff2e88" c="#ff8a00" b="#ffd200" />
      <defs>
        <radialGradient id={`glow-${uid}`}>
          <stop offset="0" stopColor="#fff7ae" stopOpacity={0.9} />
          <stop offset="1" stopColor="#fff7ae" stopOpacity={0} />
        </radialGradient>
      </defs>
      <g className="sink">
        <circle cx={90} cy={150} r={70} fill={`url(#glow-${uid})`} />
        <circle cx={90} cy={150} r={36} fill="#fff36b" />
      </g>
      <g className="slow" opacity={0.85}>
        <ellipse cx={40} cy={70} rx={28} ry={7} fill="#ffb3c6" />
        <ellipse cx={58} cy={64} rx={18} ry={6} fill="#ffc8dd" />
      </g>
      <g className="slow" style={{ animationDelay: "-7s" }} opacity={0.7}>
        <ellipse cx={120} cy={100} rx={30} ry={6} fill="#ffafcc" />
      </g>
      <g className="slow" style={{ animationDelay: "-3s" }}>
        <Bird x={40} y={120} />
        <Bird x={56} y={112} s={0.8} d={-0.2} />
        <Bird x={70} y={124} s={0.7} d={-0.35} />
      </g>
      <g className="wave">
        <path d="M-20 210 Q 25 195 70 210 T 160 210 T 250 210 V 330 H -20 Z" fill="#6b1fff" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} className="blink" style={{ animationDelay: `${i * -0.3}s` }} x={70 + (i % 3) * 14} y={218 + i * 6} width={22 - i * 3} height={2} rx={1} fill="#ffe66d" />
        ))}
        <path d="M-20 245 Q 25 233 70 245 T 160 245 T 250 245 V 330 H -20 Z" fill="#3a0ca3" />
      </g>
      {/* A pier, and someone sitting at the end of it */}
      <rect x={0} y={236} width={120} height={5} fill="#1a0533" />
      {[10, 40, 70, 100].map((x) => (
        <rect key={x} x={x} y={240} width={4} height={40} fill="#1a0533" />
      ))}
      <circle cx={108} cy={222} r={5} fill="#1a0533" />
      <path d="M108 227 L 106 236 L 116 236" stroke="#1a0533" strokeWidth={5} strokeLinecap="round" fill="none" />
    </>
  ),
  pasta: ({ uid }) => (
    <>
      <Bg uid={uid} a="#fff3b0" b="#ffb347" />
      {/* Tiled wall */}
      {Array.from({ length: 6 }, (_, r) =>
        Array.from({ length: 5 }, (_, c) => <rect key={`${r}-${c}`} x={c * 38 + (r % 2) * 19 - 10} y={r * 22} width={36} height={20} fill="none" stroke="#ffffff" strokeOpacity={0.6} />),
      )}
      <rect y={225} width={180} height={95} fill="#8d5524" />
      <rect y={225} width={180} height={6} fill="#5d3a1a" />
      {/* Steam */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} className="rise" style={{ animationDelay: `${i * -0.45}s` }} d={`M${62 + i * 13} 165 q -6 -10 0 -20 q 6 -10 0 -20`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      ))}
      {/* Pot */}
      <ellipse cx={90} cy={180} rx={60} ry={13} fill="#ffd9a0" />
      <g className="spin" style={{ transformOrigin: "90px 180px" }}>
        <path d="M60 178 q 10 -8 20 0 t 20 0 t 20 0" stroke="#fff3c4" strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={75} cy={183} r={3} fill="#e63946" />
        <circle cx={104} cy={176} r={3} fill="#2a9d8f" />
      </g>
      <path d="M30 180 Q 30 236 90 238 Q 150 236 150 180 Z" fill="#222" />
      <rect x={148} y={186} width={30} height={8} rx={4} fill="#222" />
      {/* Spoon, stirring */}
      <g className="sway" style={{ transformOrigin: "100px 180px" }}>
        <rect x={98} y={110} width={5} height={72} rx={2.5} fill="#c68642" />
      </g>
      {/* Cutting board */}
      <rect x={8} y={258} width={70} height={30} rx={5} fill="#deb887" />
      <circle cx={28} cy={272} r={9} fill="#e63946" />
      <path d="M48 270 q 8 -10 16 0 q -8 6 -16 0" fill="#2a9d8f" />
    </>
  ),
  rain: ({ uid }) => (
    <>
      <Bg uid={uid} a="#00b4ff" b="#2b2d9e" />
      {/* City lights behind the glass, out of focus */}
      {[[30, 120, "#ffd166"], [70, 160, "#ef476f"], [120, 110, "#06d6a0"], [150, 180, "#ffd166"], [50, 210, "#118ab2"], [110, 220, "#ef476f"]].map(([x, y, c], i) => (
        <circle key={i} className="pulse" style={{ animationDelay: `${i * -0.4}s` }} cx={x as number} cy={y as number} r={14} fill={c as string} opacity={0.35} />
      ))}
      {/* Raindrops on the glass, trickling */}
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} className={i % 3 ? "fall" : "trickle"} style={{ animationDelay: `${r2((i * -0.53) % 2)}s` }} cx={26 + ((i * 37) % 130)} cy={50 + ((i * 23) % 60)} rx={1.6} ry={i % 3 ? 5 : 3} fill="#e0f7ff" opacity={0.9} />
      ))}
      {/* Window frame */}
      <rect x={16} y={36} width={148} height={226} rx={4} fill="none" stroke="#f1f1f1" strokeWidth={7} />
      <line x1={90} y1={36} x2={90} y2={262} stroke="#f1f1f1" strokeWidth={5} />
      <line x1={16} y1={150} x2={164} y2={150} stroke="#f1f1f1" strokeWidth={4} />
      {/* Curtain */}
      <path className="sway" d="M0 0 H 26 Q 18 140 30 300 H 0 Z" fill="#ff7096" />
      {/* Sill, mug, steam */}
      <rect x={0} y={262} width={180} height={14} fill="#f1f1f1" />
      <rect x={112} y={240} width={22} height={22} rx={3} fill="#ffd166" />
      <path d="M134 246 q 8 0 8 6 q 0 6 -8 6" stroke="#ffd166" strokeWidth={3} fill="none" />
      {[0, 1].map((i) => (
        <path key={i} className="rise" style={{ animationDelay: `${i * -1.1}s` }} d={`M${119 + i * 8} 236 q -4 -6 0 -12 q 4 -6 0 -12`} stroke="#fff" strokeWidth={2} fill="none" opacity={0.7} />
      ))}
    </>
  ),
  dance: ({ uid }) => (
    <>
      <Bg uid={uid} a="#7b2ff7" b="#f107a3" />
      {/* Bedroom: poster, string lights, ring light */}
      <rect x={18} y={40} width={40} height={54} fill="#00f5d4" transform="rotate(-4 38 67)" />
      <rect x={24} y={48} width={28} height={20} fill="#fee440" transform="rotate(-4 38 58)" />
      <path d="M0 22 Q 45 40 90 24 T 180 24" stroke="#fff" strokeWidth={1} fill="none" opacity={0.6} />
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} className="blink" style={{ animationDelay: `${i * -0.21}s` }} cx={10 + i * 20} cy={28 + Math.round(Math.sin(i) * 6)} r={2.5} fill={["#fee440", "#00f5d4", "#ff99c8"][i % 3]} />
      ))}
      <circle cx={140} cy={92} r={22} fill="none" stroke="#fff" strokeWidth={6} opacity={0.85} />
      <rect x={139} y={114} width={2} height={130} fill="#ddd" />
      {/* The dancer: two poses, swapping on the beat */}
      <g className="bob">
        <circle cx={80} cy={140} r={13} fill="#ffd6a5" />
        <path d="M68 136 Q 80 118 92 136" fill="#3a0ca3" />
        <rect x={68} y={152} width={24} height={40} rx={8} fill="#00f5d4" />
        <g className="poseA">
          <path d="M70 160 L 50 136 M90 160 L 112 178" stroke="#ffd6a5" strokeWidth={7} strokeLinecap="round" />
          <path d="M74 192 L 62 238 M86 192 L 100 236" stroke="#1d3557" strokeWidth={9} strokeLinecap="round" />
        </g>
        <g className="poseB">
          <path d="M70 160 L 52 182 M90 160 L 110 134" stroke="#ffd6a5" strokeWidth={7} strokeLinecap="round" />
          <path d="M74 192 L 66 238 M86 192 L 108 228" stroke="#1d3557" strokeWidth={9} strokeLinecap="round" />
        </g>
      </g>
      <ellipse cx={80} cy={252} rx={30} ry={5} fill="#000" opacity={0.25} />
      <rect y={256} width={180} height={64} fill="#2d0057" />
      <rect y={256} width={180} height={64} fill="#fff" className="flash" opacity={0.06} />
    </>
  ),
  city: ({ uid }) => (
    <>
      <Bg uid={uid} a="#0b0033" b="#3d0066" />
      {/* Outside the bus window, the city goes by */}
      <g className="passby">
        {[[0, 90, 34], [38, 60, 26], [68, 110, 40], [112, 75, 30], [146, 100, 34]].map(([x, y, w], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={200 - y} fill="#1b0b4a" />
            {Array.from({ length: 6 }, (_, j) => (
              <rect key={j} className={(i + j) % 3 === 0 ? "blink" : ""} style={{ animationDelay: `${j * -0.5}s` }} x={x + 5 + (j % 2) * (w / 2 - 3)} y={y + 8 + Math.floor(j / 2) * 18} width={7} height={8} fill="#ffe66d" />
            ))}
          </g>
        ))}
        {[20, 80, 140].map((x) => (
          <g key={x}>
            <rect x={x} y={150} width={3} height={60} fill="#555" />
            <circle cx={x + 1.5} cy={150} r={6} fill="#ffd166" opacity={0.9} />
          </g>
        ))}
      </g>
      {/* The bus: window frame, seat backs, a pole, a reflection */}
      <rect x={0} y={0} width={180} height={40} fill="#14213d" />
      <rect x={0} y={200} width={180} height={120} fill="#14213d" />
      <rect x={8} y={44} width={164} height={152} rx={10} fill="none" stroke="#2b2d42" strokeWidth={8} />
      <ellipse cx={120} cy={140} rx={16} ry={20} fill="#fff" opacity={0.07} />
      <rect x={30} y={222} width={56} height={70} rx={10} fill="#e63946" />
      <rect x={100} y={222} width={56} height={70} rx={10} fill="#e63946" />
      <rect x={92} y={0} width={5} height={320} fill="#ffd166" />
      <rect x={60} y={14} width={60} height={14} rx={3} fill="#000" />
      <text x={90} y={24.5} textAnchor="middle" fontFamily={SANS} fontSize={8} fill="#ff9f1c" className="blink">
        NEXT: ELM ST
      </text>
    </>
  ),
  plant: ({ uid }) => (
    <>
      <Bg uid={uid} a="#c6ff00" b="#00b894" />
      {/* Night falls and lifts, thirty times */}
      <rect width={180} height={320} fill="#0b1d51" className="daynight" />
      <circle className="sink" cx={150} cy={50} r={12} fill="#fff36b" />
      <rect x={20} y={20} width={140} height={190} fill="none" stroke="#fff" strokeWidth={5} />
      <line x1={90} y1={20} x2={90} y2={210} stroke="#fff" strokeWidth={4} />
      <rect y={250} width={180} height={70} fill="#e9c46a" />
      <g className="grow">
        <path d="M90 252 C 88 210 94 170 90 120" stroke="#0a6b2b" strokeWidth={5} fill="none" />
        {[[72, 220, -25], [108, 205, 25], [74, 185, -30], [106, 168, 30], [78, 148, -30], [102, 134, 30]].map(([x, y, a], i) => (
          <ellipse key={i} className="pop" style={{ animationDelay: `calc(var(--spd) * ${-8 + i * 0.6}s)` }} cx={x} cy={y} rx={17 - i} ry={8} fill={i % 2 ? "#22c55e" : "#18a34a"} transform={`rotate(${a} ${x} ${y})`} />
        ))}
      </g>
      <path d="M58 250 H 122 L 113 296 H 67 Z" fill="#d9480f" />
      <rect x={54} y={244} width={72} height={10} rx={2} fill="#e8590c" />
    </>
  ),
  slime: ({ uid }) => (
    <>
      <Bg uid={uid} a="#ff9ff3" b="#54a0ff" />
      <rect y={230} width={180} height={90} fill="#fdfdfd" opacity={0.6} />
      <g className="squish">
        <path d="M30 210 C 30 140 150 140 150 210 C 150 250 30 250 30 210 Z" fill="#48dbfb" />
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={45 + ((i * 41) % 95)} cy={175 + ((i * 17) % 55)} r={1.6} fill={["#fff", "#feca57", "#ff6b6b"][i % 3]} />
        ))}
        <path d="M55 190 C 65 172 95 170 108 182" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
      </g>
      {/* Two hands, pressing in */}
      <g className="bob">
        <path d="M18 150 q 20 -6 34 10 l -4 14 q -16 -10 -32 -4 Z" fill="#ffd6a5" />
        <path d="M162 150 q -20 -6 -34 10 l 4 14 q 16 -10 32 -4 Z" fill="#ffd6a5" />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} className="pulse" style={{ animationDelay: `${i * -0.25}s` }} cx={30 + i * 40} cy={100 + (i % 2) * 20} r={5} fill="#fff" />
      ))}
    </>
  ),
  fact: ({ uid, text }) => (
    <>
      <Bg uid={uid} a="#03045e" b="#0077b6" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} className="rise" style={{ animationDelay: `${i * -0.37}s` }} cx={30 + i * 25} cy={300 - (i % 3) * 20} r={3 + (i % 3)} fill="none" stroke="#caf0f8" strokeWidth={1} />
      ))}
      <g className="bob">
        <ellipse cx={90} cy={110} rx={32} ry={36} fill="#ff006e" />
        <circle cx={78} cy={108} r={6} fill="#fff" />
        <circle cx={102} cy={108} r={6} fill="#fff" />
        <circle cx={79} cy={110} r={3} fill="#111" />
        <circle cx={103} cy={110} r={3} fill="#111" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            className="sway"
            style={{ animationDelay: `${i * -0.3}s`, transformOrigin: "top center" }}
            d={`M ${r2(66 + i * 7)} 140 q ${r2(Math.cos(i) * 14)} 24 ${r2(Math.cos(i * 2) * 8)} 46`}
            stroke="#ff006e"
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
          />
        ))}
        {/* Three hearts */}
        {[70, 90, 110].map((x, i) => (
          <text key={x} className="pulse" style={{ animationDelay: `${i * -0.33}s` }} x={x} y={74} fontSize={11} textAnchor="middle">
            ❤
          </text>
        ))}
      </g>
      <foreignObject x={14} y={208} width={152} height={90}>
        <p style={{ color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 17, lineHeight: 1.15, textAlign: "center", margin: 0 }}>{text}</p>
      </foreignObject>
    </>
  ),
  skate: ({ uid }) => (
    <>
      <Bg uid={uid} a="#00f5d4" b="#00bbf9" />
      {/* Trees, a fence, the park */}
      {[20, 60, 150].map((x, i) => (
        <g key={x} className="sway" style={{ animationDelay: `${i * -0.7}s` }}>
          <rect x={x - 2} y={150} width={4} height={60} fill="#6d4c41" />
          <circle cx={x} cy={140} r={20} fill="#2a9d8f" />
        </g>
      ))}
      <path d="M0 205 H 180" stroke="#555" strokeWidth={1.5} />
      {Array.from({ length: 10 }, (_, i) => (
        <line key={i} x1={i * 20} y1={190} x2={i * 20} y2={205} stroke="#555" strokeWidth={1.5} />
      ))}
      <path d="M0 250 Q 90 190 180 250 V 320 H 0 Z" fill="#adb5bd" />
      <path d="M0 250 Q 90 190 180 250" stroke="#6c757d" strokeWidth={3} fill="none" />
      {/* The skater: rolls, pops, lands */}
      <g className="hop" style={{ transformOrigin: "60px 230px" }}>
        <rect x={40} y={226} width={40} height={5} rx={2.5} fill="#111" />
        <circle cx={47} cy={234} r={3.5} fill="#ff006e" />
        <circle cx={73} cy={234} r={3.5} fill="#ff006e" />
        <path d="M52 226 L 56 206 M68 226 L 64 206" stroke="#264653" strokeWidth={6} strokeLinecap="round" />
        <rect x={52} y={180} width={16} height={28} rx={5} fill="#e76f51" />
        <path d="M54 186 L 38 176 M66 186 L 82 194" stroke="#ffd6a5" strokeWidth={5} strokeLinecap="round" />
        <circle cx={60} cy={172} r={9} fill="#ffd6a5" />
        <path d="M51 170 Q 60 158 69 170 Z" fill="#264653" />
      </g>
    </>
  ),
  ocean: ({ uid }) => (
    <>
      <Bg uid={uid} a="#48cae4" b="#ade8f4" />
      <circle cx={140} cy={56} r={18} fill="#fff1a8" />
      <g className="slow">
        <Bird x={40} y={70} />
        <Bird x={60} y={62} s={0.8} d={-0.25} />
      </g>
      {[0, 1].map((i) => (
        <path
          key={i}
          className="wave"
          style={{ animationDelay: `${i * -1.2}s` }}
          d={`M-30 ${120 + i * 24} Q 15 ${110 + i * 24} 60 ${120 + i * 24} T 150 ${120 + i * 24} T 240 ${120 + i * 24} V 190 H -30 Z`}
          fill={["#0096c7", "#0077b6"][i]}
        />
      ))}
      {/* Low tide: wet sand, pools, a crab */}
      <path d="M0 180 Q 90 168 180 182 V 320 H 0 Z" fill="#e9c46a" />
      <path d="M0 186 Q 90 176 180 188" stroke="#d4a373" strokeWidth={6} fill="none" opacity={0.7} />
      <ellipse cx={50} cy={240} rx={28} ry={9} fill="#90e0ef" opacity={0.9} />
      <ellipse cx={130} cy={270} rx={22} ry={7} fill="#90e0ef" opacity={0.9} />
      {[[70, 215], [80, 228], [92, 240], [104, 254]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={3} ry={5} fill="#d4a373" transform={`rotate(-30 ${x} ${y})`} />
      ))}
      <g className="walk">
        <ellipse cx={30} cy={290} rx={9} ry={6} fill="#e63946" />
        <path d="M22 286 l -6 -6 M38 286 l 6 -6 M24 294 l -6 4 M36 294 l 6 4" stroke="#e63946" strokeWidth={2} strokeLinecap="round" />
        <circle cx={27} cy={284} r={1.4} fill="#111" />
        <circle cx={33} cy={284} r={1.4} fill="#111" />
      </g>
    </>
  ),
  workout: ({ uid }) => (
    <>
      <Bg uid={uid} a="#ff0054" b="#ffbd00" />
      {/* A living room with a mat */}
      <rect x={120} y={40} width={44} height={60} fill="#fff" opacity={0.25} />
      <path d="M0 230 L 180 230" stroke="#fff" strokeOpacity={0.4} />
      <rect x={20} y={262} width={140} height={10} rx={3} fill="#3a86ff" />
      <circle className="pulse" cx={90} cy={130} r={52} fill="none" stroke="#fff" strokeWidth={9} />
      {["60", "45", "30", "15"].map((n, i) => (
        <text
          key={n}
          className="cap4"
          style={{ animationDelay: `calc(var(--spd) * ${-10 + i * 2.5}s)` }}
          x={90}
          y={146}
          textAnchor="middle"
          fontSize={44}
          fontWeight={900}
          fill="#fff"
          fontFamily={SANS}
        >
          {n}
        </text>
      ))}
      {/* Someone doing squats */}
      <g className="bob2" style={{ transformOrigin: "90px 262px" }}>
        <circle cx={90} cy={196} r={8} fill="#ffd6a5" />
        <rect x={83} y={205} width={14} height={24} rx={5} fill="#111" />
        <path d="M84 212 L 70 222 M96 212 L 110 222" stroke="#ffd6a5" strokeWidth={4} strokeLinecap="round" />
        <path d="M86 228 L 80 262 M94 228 L 100 262" stroke="#3a0ca3" strokeWidth={6} strokeLinecap="round" />
      </g>
    </>
  ),
  dog: ({ uid }) => (
    <>
      <Bg uid={uid} a="#fee440" b="#f15bb5" />
      {/* Hallway: door, leash on the hook, a rug */}
      <rect x={110} y={40} width={54} height={196} fill="#9b5de5" />
      <circle cx={154} cy={140} r={3} fill="#fee440" />
      <rect x={20} y={70} width={22} height={4} fill="#6d4c41" />
      <path className="sway" style={{ transformOrigin: "30px 72px" }} d="M30 72 C 26 100 40 110 34 130" stroke="#e63946" strokeWidth={3} fill="none" />
      <ellipse cx={80} cy={276} rx={70} ry={12} fill="#00bbf9" />
      {/* The dog, who heard it */}
      <g className="hop" style={{ transformOrigin: "80px 260px" }}>
        <ellipse cx={80} cy={226} rx={40} ry={22} fill="#a0522d" />
        <ellipse cx={86} cy={232} rx={20} ry={11} fill="#d2b48c" />
        <circle cx={118} cy={200} r={18} fill="#a0522d" />
        <ellipse cx={130} cy={210} rx={10} ry={7} fill="#d2b48c" />
        <ellipse className="flap" cx={108} cy={188} rx={6} ry={12} fill="#6b3410" transform="rotate(-20 108 188)" />
        <circle cx={120} cy={196} r={3} fill="#111" />
        <circle cx={136} cy={207} r={3.5} fill="#111" />
        <path d="M128 216 q 4 6 8 0" stroke="#111" strokeWidth={1.5} fill="#ff6b9d" />
        <path className="wag" d="M40 218 l -24 -16" stroke="#a0522d" strokeWidth={8} strokeLinecap="round" />
        <path d="M58 244 v 18 M74 246 v 18 M96 246 v 18 M110 242 v 18" stroke="#a0522d" strokeWidth={8} strokeLinecap="round" />
      </g>
    </>
  ),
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
