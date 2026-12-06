import { useId } from "react";
import type { Backdrop, Face, Figure, Thumb } from "@/lib/lab/subway";

/**
 * Ink-line drawings for "The Subway Car". Every stroked shape carries
 * pathLength={1} so the `.ink` class can draw it in, like a pen.
 *
 * Tone, light and shadow sit under the lines, as a printmaker would lay
 * them: grey washes, hatching on the side away from the light (the strip
 * lights in the car's ceiling), cast shadows on the wall and floor. They
 * carry the class `wash` and fade in once the pen has started. Faces are
 * left untouched: they are what the player reads.
 */

const INK = "#111";
const stroke = { stroke: INK, strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, pathLength: 1 };

export const inkStyle = `
.ink path[pathLength], .ink line[pathLength], .ink circle.s, .ink rect[pathLength] {
  stroke-dasharray: 1; stroke-dashoffset: 1; animation: ink-draw 1.6s ease forwards;
}
.ink circle.f { opacity: 0; animation: ink-fade .6s ease 1s forwards; }
.ink .wash { opacity: 0; animation: ink-fade .9s ease .5s forwards; }
@keyframes ink-draw { to { stroke-dashoffset: 0; } }
@keyframes ink-fade { to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .ink path[pathLength], .ink line[pathLength], .ink circle.s, .ink rect[pathLength] { animation: none; stroke-dashoffset: 0; }
  .ink circle.f { animation: none; opacity: 1; }
  .ink .wash { animation: none; opacity: 1; }
}`;

/** Hatching for shadow sides, and the wall's fall-off from the ceiling lights. Same ids everywhere, same content. */
function InkDefs() {
  return (
    <defs>
      <pattern id="ink-hatch" width={3} height={3} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1={0} y1={0} x2={0} y2={3} stroke={INK} strokeWidth={0.55} />
      </pattern>
      <pattern id="ink-hatch-wide" width={4.5} height={4.5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1={0} y1={0} x2={0} y2={4.5} stroke="#777" strokeWidth={0.5} />
      </pattern>
      <linearGradient id="ink-wall" gradientUnits="userSpaceOnUse" x1={0} y1={28} x2={0} y2={228}>
        <stop offset={0} stopColor="#fbfaf8" />
        <stop offset={0.55} stopColor="#efedea" />
        <stop offset={1} stopColor="#e2dfda" />
      </linearGradient>
      <linearGradient id="ink-glass" gradientUnits="userSpaceOnUse" x1={0} y1={45} x2={0} y2={105}>
        <stop offset={0} stopColor="#3a3a3f" />
        <stop offset={1} stopColor="#1d1d21" />
      </linearGradient>
      <linearGradient id="ink-under" gradientUnits="userSpaceOnUse" x1={0} y1={184} x2={0} y2={228}>
        <stop offset={0} stopColor="#000" stopOpacity={0.2} />
        <stop offset={1} stopColor="#000" stopOpacity={0.03} />
      </linearGradient>
    </defs>
  );
}

/** Head centre in the figure's local frame (origin at the hips, on the bench). */
export function headOf(f: Figure) {
  const lean = 6 * f.slump;
  return { hx: lean * 1.4, hy: -82 + 7 * f.slump };
}

function FaceMarks({ face, hx, hy }: { face: Face; hx: number; hy: number }) {
  const ey = hy - 1;
  const my = hy + 7;
  const eyes = [hx - 5.5, hx + 5.5];
  return (
    <g>
      {eyes.map((ex, i) => {
        if (face.eyes === "closed") return <path key={i} d={`M ${ex - 2.5} ${ey} Q ${ex} ${ey + 1.8} ${ex + 2.5} ${ey}`} fill="none" {...stroke} strokeWidth={1.1} />;
        const dx = face.eyes === "away" ? 3 : 0;
        const dy = face.eyes === "down" ? 2.2 : 0;
        return <circle key={i} className="f" cx={ex + dx} cy={ey + dy} r={1.4} fill={INK} />;
      })}
      {face.tired
        ? eyes.map((ex, i) => <path key={`t${i}`} d={`M ${ex - 2.4} ${ey + 3.6} Q ${ex} ${ey + 4.8} ${ex + 2.4} ${ey + 3.6}`} fill="none" {...stroke} strokeWidth={0.6} />)
        : null}
      {face.brows === "worried" ? (
        <>
          <path d={`M ${hx - 8.5} ${ey - 4} L ${hx - 3} ${ey - 6.2}`} fill="none" {...stroke} strokeWidth={1} />
          <path d={`M ${hx + 8.5} ${ey - 4} L ${hx + 3} ${ey - 6.2}`} fill="none" {...stroke} strokeWidth={1} />
        </>
      ) : (
        <>
          <path d={`M ${hx - 8.5} ${ey - 5} L ${hx - 3} ${ey - 5.2}`} fill="none" {...stroke} strokeWidth={1} />
          <path d={`M ${hx + 8.5} ${ey - 5} L ${hx + 3} ${ey - 5.2}`} fill="none" {...stroke} strokeWidth={1} />
        </>
      )}
      {face.mouth === "smile" ? <path d={`M ${hx - 5} ${my} Q ${hx} ${my + 4} ${hx + 5} ${my}`} fill="none" {...stroke} /> : null}
      {face.mouth === "flat" ? <path d={`M ${hx - 4} ${my + 1} L ${hx + 4} ${my + 1}`} fill="none" {...stroke} /> : null}
      {face.mouth === "tight" ? <path d={`M ${hx - 2.5} ${my + 1} L ${hx + 2.5} ${my + 1}`} fill="none" {...stroke} strokeWidth={1.6} /> : null}
      {face.mouth === "small" ? <path d={`M ${hx - 3} ${my + 0.6} Q ${hx + 0.5} ${my + 2} ${hx + 3.5} ${my - 0.2}`} fill="none" {...stroke} /> : null}
    </g>
  );
}

/** A seated person, facing you. Drawn around the hips at (0, 0). */
export function Person({ figure: f, face }: { figure: Figure; face: Face }) {
  const lean = 6 * f.slump;
  const { hx, hy } = headOf(f);
  const uid = useId().replace(/:/g, "");
  const torso = `M ${-20 + lean} -52 Q ${-25 + lean} -20 -18 0 L 18 0 Q ${25 + lean} -20 ${20 + lean} -52 Q ${lean} -60 ${-20 + lean} -52 Z`;
  return (
    <g>
      <InkDefs />
      <defs>
        <clipPath id={`torso-${uid}`}>
          <path d={torso} />
        </clipPath>
        <clipPath id={`head-${uid}`}>
          <circle cx={hx} cy={hy} r={15} />
        </clipPath>
      </defs>
      {/* Their shadow, thrown on the wall behind and the floor below by the ceiling lights */}
      <g className="wash">
        <path d={torso} transform="translate(6 5)" fill="#000" opacity={0.06} />
        <circle cx={hx + 6} cy={hy + 5} r={f.hood ? 21 : 15.5} fill="#000" opacity={0.055} />
        <ellipse cx={0} cy={55} rx={28} ry={3.2} fill="#000" opacity={0.14} />
      </g>
      {/* legs */}
      <path d="M -18 4 Q -10 -2 -4 4 M 4 4 Q 10 -2 18 4" fill="none" {...stroke} />
      <path d="M -12 4 L -14 52 L -22 54 M 12 4 L 14 52 L 22 54" fill="none" {...stroke} />
      {/* torso */}
      <path d={torso} fill="#ebe8e3" {...stroke} />
      {/* Light from above and to the left: the far side of the coat in hatching, a lit edge on the near side */}
      <g className="wash">
        <g clipPath={`url(#torso-${uid})`}>
          <rect x={lean + 7} y={-62} width={30} height={64} fill="url(#ink-hatch)" opacity={0.32} />
          <rect x={-26 + lean} y={-6} width={52} height={8} fill="#000" opacity={0.06} />
        </g>
        <path d={`M ${-17.5 + lean} -50 Q ${-21.5 + lean} -22 -15.5 -3`} fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" />
      </g>
      {f.badge ? (
        <>
          <path d={`M ${lean - 8} -56 L ${lean} -46 L ${lean + 8} -56`} fill="none" {...stroke} />
          <rect x={lean + 6} y={-42} width={7} height={9} fill="#fff" {...stroke} strokeWidth={1} />
        </>
      ) : null}
      {/* arms and hands in the lap */}
      <path d={`M ${-20 + lean} -50 Q -31 -22 -10 -7 M ${20 + lean} -50 Q 31 -22 10 -7`} fill="none" {...stroke} />
      {f.hold === "bag" ? (
        <>
          <path d="M -12 -18 Q 0 -30 12 -18" fill="none" {...stroke} />
          <rect x={-21} y={-18} width={42} height={17} fill="#d8d4cd" {...stroke} />
          <rect className="wash" x={-21} y={-7} width={42} height={6} fill="url(#ink-hatch)" opacity={0.35} />
        </>
      ) : null}
      {f.hold === "book" ? (
        <>
          <rect x={-12} y={-17} width={24} height={14} fill="#fff" {...stroke} />
          <path className="wash" d="M0 -16 V -4 M-9 -13 H -3 M-9 -10 H -3 M3 -13 H 9 M3 -10 H 9" stroke="#aaa" strokeWidth={0.6} />
        </>
      ) : null}
      {f.hold === "phone" ? (
        <>
          <rect x={-4} y={-18} width={8} height={13} rx={1} fill="#2a2a2e" {...stroke} />
          <path className="wash" d="M-2.4 -16 L 1 -16" stroke="#fff" strokeWidth={0.8} opacity={0.7} />
        </>
      ) : null}
      <circle className="s" cx={-9} cy={-6} r={3} fill="#fff" {...stroke} />
      <circle className="s" cx={9} cy={-6} r={3} fill="#fff" {...stroke} />
      {f.wristband ? <path d="M -14 -9.5 L -9.5 -11" fill="none" {...stroke} strokeWidth={3} /> : null}
      {/* neck and head */}
      <path d={`M ${lean} -58 L ${hx * 0.9} ${hy + 14}`} fill="none" {...stroke} />
      {f.hood ? (
        <>
          <path d={`M ${hx - 21} ${hy + 22} Q ${hx - 25} ${hy - 25} ${hx} ${hy - 25} Q ${hx + 25} ${hy - 25} ${hx + 21} ${hy + 22}`} fill="#dcd8d1" {...stroke} />
          <path className="wash" d={`M ${hx + 10} ${hy - 20} Q ${hx + 24} ${hy - 12} ${hx + 21} ${hy + 22}`} fill="none" stroke="url(#ink-hatch)" strokeWidth={6} opacity={0.6} />
        </>
      ) : null}
      <circle className="s" cx={hx} cy={hy} r={15} fill="#fff" {...stroke} />
      {/* The side of the face away from the light: a crescent of fine hatching, clear of the eyes */}
      <g className="wash" clipPath={`url(#head-${uid})`}>
        <circle cx={hx + 20} cy={hy + 6} r={10} fill="url(#ink-hatch)" opacity={0.28} />
      </g>
      {!f.hood ? <path d={`M ${hx - 15} ${hy - 2} Q ${hx - 14} ${hy - 19} ${hx} ${hy - 18} Q ${hx + 14} ${hy - 19} ${hx + 15} ${hy - 2}`} fill="none" {...stroke} /> : null}
      {f.earbuds ? (
        <>
          <circle className="f" cx={hx - 15} cy={hy + 2} r={2} fill={INK} />
          <circle className="f" cx={hx + 15} cy={hy + 2} r={2} fill={INK} />
        </>
      ) : null}
      <FaceMarks face={face} hx={hx} hy={hy} />
    </g>
  );
}

/** The car around them: windows, a pole, a handrail, the bench. */
export function Car() {
  return (
    <g>
      <InkDefs />
      <CarWash />
      <line x1={10} y1={28} x2={390} y2={28} {...stroke} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={30 + i * 120} y={45} width={100} height={60} rx={6} fill="none" {...stroke} strokeWidth={1} />
      ))}
      <line x1={46} y1={28} x2={46} y2={228} {...stroke} strokeWidth={2.2} />
      <line x1={354} y1={28} x2={354} y2={228} {...stroke} strokeWidth={2.2} />
      <rect x={80} y={172} width={240} height={12} fill="none" {...stroke} />
      <line x1={10} y1={228} x2={390} y2={228} {...stroke} />
      <CarDetail />
    </g>
  );
}

/**
 * Tone under the car's lines: strip lights in the ceiling, the wall darkening
 * away from them, black tunnel behind the glass, the bench and its shadow.
 */
function CarWash() {
  return (
    <g className="wash">
      <rect x={10} y={10} width={380} height={18} fill="#f4f3f0" />
      {[70, 190, 310].map((x) => (
        <g key={x}>
          <rect x={x - 34} y={18} width={68} height={6} rx={2} fill="#fff" stroke="#c9c5be" strokeWidth={0.6} />
          <path d={`M${x - 34} 24 L ${x - 60} 28 H ${x + 60} L ${x + 34} 24 Z`} fill="#fff" opacity={0.8} />
        </g>
      ))}
      <rect x={10} y={28} width={380} height={200} fill="url(#ink-wall)" />
      {/* Doors at the ends, set back a little */}
      {[12, 368].map((x) => (
        <g key={x}>
          <rect x={x} y={40} width={20} height={188} fill="#e3e0da" />
          <rect x={x + 4} y={52} width={12} height={48} rx={2} fill="url(#ink-glass)" />
        </g>
      ))}
      {/* Windows onto the dark tunnel, a faint reflection across each */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={30 + i * 120} y={45} width={100} height={60} rx={6} fill="url(#ink-glass)" />
          <path d={`M${44 + i * 120} 45 L ${64 + i * 120} 45 L ${40 + i * 120} 105 L ${30 + i * 120} 105 L ${30 + i * 120} 80 Z`} fill="#fff" opacity={0.06} />
        </g>
      ))}
      {/* Ad cards */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={34 + i * 120} y={31} width={92} height={11} fill="#fff" />
      ))}
      {/* The bench, lit along its top edge; dark beneath */}
      <rect x={80} y={184} width={240} height={44} fill="url(#ink-under)" />
      <rect x={80} y={172} width={240} height={12} fill="#cfcac2" />
      <rect x={80} y={172.5} width={240} height={2} fill="#fff" opacity={0.85} />
      {/* Floor, and the poles' chrome */}
      <rect x={10} y={228} width={380} height={12} fill="#dbd7d0" />
      <line x1={47.4} y1={30} x2={47.4} y2={226} stroke="#fff" strokeWidth={0.8} />
      <line x1={355.4} y1={30} x2={355.4} y2={226} stroke="#fff" strokeWidth={0.8} />
    </g>
  );
}

/** The things that make it a particular car: ads, straps, doors, a map, seat dividers. Thin grey, behind the people. */
function CarDetail() {
  const g = { stroke: "#9a9a9a", strokeWidth: 0.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  return (
    <g {...g}>
      {/* Ad cards above the windows */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={34 + i * 120} y={31} width={92} height={11} />
          <line x1={40 + i * 120} y1={35} x2={70 + i * 120} y2={35} />
          <line x1={40 + i * 120} y1={38.5} x2={96 + i * 120} y2={38.5} />
          <circle cx={116 + i * 120} cy={36.5} r={3} />
        </g>
      ))}
      {/* Straps, hanging from the rail */}
      {[140, 260].map((x, i) => (
        <g key={x} className="strap" style={{ transformOrigin: `${x}px 28px`, animationDelay: `${i * -0.6}s` }}>
          <line x1={x} y1={28} x2={x} y2={40} />
          <path d={`M${x - 4} 40 h8 v4 q0 6 -4 6 q-4 0 -4 -6 Z`} />
        </g>
      ))}
      {/* Doors at either end, each with a window */}
      {[12, 368].map((x) => (
        <g key={x}>
          <rect x={x} y={40} width={20} height={188} />
          <rect x={x + 4} y={52} width={12} height={48} rx={2} />
        </g>
      ))}
      {/* A route map between two windows */}
      <line x1={98} y1={126} x2={152} y2={126} />
      {[100, 113, 126, 139, 152].map((x, i) => (
        <circle key={x} cx={x} cy={126} r={i === 2 ? 2.4 : 1.6} fill={i === 2 ? "#9a9a9a" : "#fff"} />
      ))}
      {/* Seat dividers and the floor */}
      {[140, 260].map((x) => (
        <path key={x} d={`M${x} 172 v-10 q0 -4 4 -4`} />
      ))}
      {[60, 130, 200, 270, 340].map((x) => (
        <line key={x} x1={x} y1={228} x2={x - 14} y2={236} />
      ))}
    </g>
  );
}

const thin = { stroke: INK, strokeWidth: 1, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

/** A tiny ink drawing for a profile post, in a 40 × 40 box. */
export function PostThumb({ kind }: { kind: Thumb }) {
  return (
    <svg viewBox="0 0 40 40" className="block h-full w-full" aria-hidden="true">
      {kind === "plant" ? <path d="M13 28 H27 L25 36 H15 Z" fill="#e2d6c9" /> : null}
      {kind === "coffee" ? <path d="M11 17 H27 V27 Q27 33 19 33 Q11 33 11 27 Z" fill="#e8e2da" /> : null}
      {kind === "cat" ? <path d="M12 30 Q10 18 16 16 L14 9 L19 14 Q20 13.6 21 14 L26 9 L24 16 Q30 18 28 30 Z" fill="#e4e2df" /> : null}
      {kind === "pot" ? <path d="M8 20 H32 V28 Q32 34 20 34 Q8 34 8 28 Z" fill="#dedbd6" /> : null}
      {kind === "plant" ? (
        <g {...thin}>
          <path d="M13 28 H27 L25 36 H15 Z" />
          <path d="M20 28 C 19 20 21 16 20 10 M20 20 Q 13 17 11 12 Q 17 13 20 18 M20 16 Q 27 12 29 8 Q 23 9 20 14" />
          <path d="M4 38 H36" />
        </g>
      ) : null}
      {kind === "coffee" ? (
        <g {...thin}>
          <path d="M11 17 H27 V27 Q27 33 19 33 Q11 33 11 27 Z M27 20 Q32 20 32 24 Q32 28 27 28" />
          <path d="M16 13 Q14 10 16 7 M21 13 Q19 10 21 7" />
          <path d="M7 35 H31" />
        </g>
      ) : null}
      {kind === "cat" ? (
        <g {...thin}>
          <path d="M12 30 Q10 18 16 16 L14 9 L19 14 Q20 13.6 21 14 L26 9 L24 16 Q30 18 28 30 Z" />
          <path d="M28 28 Q35 26 33 20" />
          <circle cx={17.5} cy={20} r={0.8} fill={INK} />
          <circle cx={22.5} cy={20} r={0.8} fill={INK} />
        </g>
      ) : null}
      {kind === "baby" ? (
        <g {...thin}>
          <circle cx={20} cy={17} r={8} />
          <path d="M17 17 h0.1 M23 17 h0.1" strokeWidth={1.8} />
          <path d="M17 21 Q20 23.5 23 21" />
          <path d="M20 9 Q22 6 24 8" />
          <path d="M10 36 Q12 26 20 26 Q28 26 30 36" />
        </g>
      ) : null}
      {kind === "pot" ? (
        <g {...thin}>
          <path d="M8 20 H32 V28 Q32 34 20 34 Q8 34 8 28 Z M5 21 H8 M32 21 H35" />
          <path d="M14 16 Q12 13 14 10 M20 16 Q18 13 20 9 M26 16 Q24 13 26 10" />
        </g>
      ) : null}
    </svg>
  );
}

/** What's behind someone on a video call, drawn in the call's 400 × 240 frame. */
export function CallBackdrop({ kind }: { kind: Backdrop }) {
  if (kind === "corridor")
    return (
      <g>
      {/* A hospital-pale hallway, the floor a shade darker, the far door in shadow */}
      <g className="wash">
        <rect x={0} y={0} width={400} height={110} fill="#f1efeb" />
        <rect x={0} y={110} width={400} height={130} fill="#e4e1db" />
        <rect x={250} y={60} width={56} height={110} fill="#dedad3" />
        <rect x={268} y={76} width={20} height={26} fill="#5a5a60" />
        <rect x={318} y={70} width={40} height={14} fill="#fff" />
        <rect x={0} y={0} width={400} height={14} fill="#fff" opacity={0.8} />
      </g>
      <g {...thin} stroke="#999">
        {/* A long hallway: a rail, a curtain, a door with a small window, a sign */}
        <line x1={0} y1={110} x2={400} y2={110} />
        <path d="M30 40 H170 M40 40 V60 Q48 70 40 80 Q32 90 40 100 M70 40 V100 M100 40 V58 Q108 70 100 84 V100" />
        <rect x={250} y={60} width={56} height={110} />
        <rect x={268} y={76} width={20} height={26} />
        <rect x={318} y={70} width={40} height={14} />
        <line x1={322} y1={77} x2={354} y2={77} />
      </g>
      </g>
    );
  if (kind === "room")
    return (
      <g>
        {/* A dim room lit by a screen */}
        <rect x={0} y={0} width={400} height={240} fill="#dcd9d4" />
        {/* The only light is the screen in front of them */}
        <g className="wash">
          <defs>
            <radialGradient id="ink-screenlight" cx="0.5" cy="1" r="0.75">
              <stop offset={0} stopColor="#fff" stopOpacity={0.85} />
              <stop offset={1} stopColor="#fff" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={400} height={240} fill="url(#ink-screenlight)" />
          <rect x={40} y={40} width={60} height={80} fill="#cfcbc4" />
        </g>
        <g {...thin} stroke="#999">
          <rect x={40} y={40} width={60} height={80} />
          <path d="M50 60 H90 M50 70 H80 M50 80 H86" />
          <path d="M320 150 L 330 90 L 350 80" />
          <path d="M340 72 L 362 84 L 352 96 Z" />
          <line x1={0} y1={170} x2={400} y2={170} />
        </g>
      </g>
    );
  return (
    <g>
    {/* The ceiling, from below: two planes meeting, one in the lamp's light */}
    <g className="wash">
      <path d="M0 0 H 400 V 60 L 120 80 L 0 40 Z" fill="#e9e6e1" />
      <path d="M0 40 L 120 80 L 400 60 V 240 H 0 Z" fill="#f4f2ef" />
      <ellipse cx={220} cy={100} rx={70} ry={26} fill="#fff" />
    </g>
    <g {...thin} stroke="#999">
      {/* The ceiling, from below: a light fixture, a corner */}
      <path d="M0 40 L 120 80 L 400 60" />
      <ellipse cx={220} cy={100} rx={46} ry={14} />
      <line x1={220} y1={70} x2={220} y2={86} />
      <path d="M198 118 l -6 10 M220 118 v 12 M242 118 l 6 10" />
    </g>
    </g>
  );
}

export const trainStyle = `
.sway { animation: car-sway 3.4s ease-in-out infinite alternate; transform-origin: 200px 228px; }
@keyframes car-sway { from { transform: rotate(-0.5deg) translateX(-1px); } to { transform: rotate(0.5deg) translateX(1px); } }
.tunnel { animation: tunnel 1.1s linear infinite; }
.strap { animation: strap 1.7s ease-in-out infinite alternate; }
@keyframes strap { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }
@keyframes tunnel { from { transform: translateX(130px); } to { transform: translateX(-130px); } }
.bob-head { animation: bob-head 4s ease-in-out infinite alternate; }
@keyframes bob-head { from { transform: translate(-1px, 0); } to { transform: translate(1.5px, 1px); } }
@media (prefers-reduced-motion: reduce) { .sway, .tunnel, .bob-head, .strap { animation: none; } }
`;

/** Tunnel lights streaming past one window, clipped to it. */
export function TunnelLights({ x, id }: { x: number; id: string }) {
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x} y={45} width={100} height={60} rx={6} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <g className="tunnel">
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <line x1={x + 4 + k * 45} y1={62 + (k % 2) * 18} x2={x + 40 + k * 45} y2={62 + (k % 2) * 18} stroke="#f3e7c6" strokeWidth={6} strokeLinecap="round" opacity={0.18} />
              <line x1={x + 10 + k * 45} y1={62 + (k % 2) * 18} x2={x + 34 + k * 45} y2={62 + (k % 2) * 18} stroke="#f7f0dc" strokeWidth={2.2} strokeLinecap="round" />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
}

/** Other riders, in grey: someone standing at the pole, someone at the end of the bench. */
export function Riders() {
  const g = { stroke: "#b5b5b5", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  return (
    <g {...g}>
      {/* Their shadows on the wall, softer than the near figure's: they're farther from it */}
      <g className="wash" stroke="none">
        <circle cx={73} cy={83} r={11} fill="#000" opacity={0.05} />
        <circle cx={305} cy={125} r={11} fill="#000" opacity={0.05} />
        <ellipse cx={69} cy={228} rx={16} ry={2.4} fill="#000" opacity={0.1} />
      </g>
      {/* Standing, holding the pole */}
      <circle cx={68} cy={78} r={11} fill="#efedea" />
      <path d="M68 89 V 160 M68 104 L 50 92 L 47 70 M68 104 L 84 130 M68 160 L 60 226 M68 160 L 78 226" />
      {/* Seated, far end, reading a phone */}
      <circle cx={300} cy={120} r={11} fill="#efedea" />
      <path d="M300 131 Q 296 150 300 170 M300 140 L 288 156 L 294 160 M300 140 L 310 156 L 302 160 M296 172 L 284 176 L 284 226 M304 172 L 316 176 L 318 226" />
      <rect x={292} y={152} width={8} height={11} rx={1} fill="#3a3a3f" />
    </g>
  );
}
