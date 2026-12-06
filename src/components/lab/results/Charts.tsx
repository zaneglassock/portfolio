/**
 * Small, typeset charts for the results page: black ink on paper, hairline
 * axes, one series each (so no legend and no colour to tell apart). Every
 * mark carries a <title> for hover, and each chart has a text alternative.
 */

const INK = "#111";
const RULE = "#d9d6d0";
const pct = (v: number) => `${Math.round(v * 100)}%`;

/** Ranked horizontal bars, 0 to 100%, the value at each tip. */
export function ShareBars({ rows, label }: { rows: { name: string; share: number }[]; label: string }) {
  const sorted = [...rows].sort((a, b) => b.share - a.share);
  const W = 560;
  const left = 150;
  const right = 48;
  const band = 26;
  const bar = 12;
  const top = 8;
  const H = top + sorted.length * band + 22;
  const x = (v: number) => left + v * (W - left - right);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full max-w-[43.5rem]" role="img" aria-label={label}>
      {[0, 0.5, 1].map((t) => (
        <g key={t}>
          <line x1={x(t)} y1={top - 4} x2={x(t)} y2={H - 18} stroke={RULE} strokeWidth={1} />
          <text x={x(t)} y={H - 4} textAnchor="middle" fontSize={12} fill="#6e665b">
            {pct(t)}
          </text>
        </g>
      ))}
      {sorted.map((r, i) => {
        const y = top + i * band + (band - bar) / 2;
        const w = Math.max(x(r.share) - left, 0);
        // Square at the baseline, a 4px rounded data end.
        const d = w > 4 ? `M${left} ${y} H ${left + w - 4} Q ${left + w} ${y} ${left + w} ${y + 4} V ${y + bar - 4} Q ${left + w} ${y + bar} ${left + w - 4} ${y + bar} H ${left} Z` : `M${left} ${y} h ${w} v ${bar} h ${-w} Z`;
        return (
          <g key={r.name}>
            <title>{`${r.name}: ${pct(r.share)}`}</title>
            <rect x={0} y={top + i * band} width={W} height={band} fill="transparent" />
            <text x={left - 10} y={y + bar - 2} textAnchor="end" fontSize={14} fill={INK}>
              {r.name}
            </text>
            <path d={d} fill={INK} />
            <text x={left + w + 6} y={y + bar - 2} fontSize={13} fill={INK}>
              {pct(r.share)}
            </text>
          </g>
        );
      })}
      <line x1={left} y1={top - 4} x2={left} y2={H - 18} stroke={INK} strokeWidth={1} />
    </svg>
  );
}

/** One person's line: how close the guesses came, medium by medium (0 to 100%). */
export function ClosenessLine({ points, labels, label }: { points: number[]; labels: string[]; label: string }) {
  const W = 560;
  const H = 200;
  const l = 44;
  const r = 24;
  const t = 22;
  const b = 44;
  const x = (i: number) => l + (i * (W - l - r)) / (points.length - 1);
  const y = (v: number) => t + (1 - v) * (H - t - b);
  const d = points.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full max-w-[43.5rem]" role="img" aria-label={label}>
      {[0, 0.5, 1].map((v) => (
        <g key={v}>
          <line x1={l} y1={y(v)} x2={W - r} y2={y(v)} stroke={RULE} strokeWidth={1} />
          <text x={l - 6} y={y(v) + 4} textAnchor="end" fontSize={12} fill="#6e665b">
            {pct(v)}
          </text>
        </g>
      ))}
      <path d={d} fill="none" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {points.map((v, i) => (
        <g key={i}>
          <title>{`${labels[i]}: ${pct(v)} close`}</title>
          <circle cx={x(i)} cy={y(v)} r={9} fill="transparent" />
          <circle cx={x(i)} cy={y(v)} r={4} fill={INK} stroke="#fff" strokeWidth={2} />
          <text x={x(i)} y={H - b + 26} textAnchor="middle" fontSize={13} fill="#6e665b">
            {labels[i].replace(/^(A|On the) /, "")}
          </text>
        </g>
      ))}
      <text x={x(points.length - 1)} y={y(points[points.length - 1]) - 9} textAnchor="end" fontSize={13} fill={INK}>
        {pct(points[points.length - 1])}
      </text>
    </svg>
  );
}
