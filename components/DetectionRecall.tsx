/**
 * Share of the true crack line that the pipeline found in 12 real camera
 * frames, before and after two fixes. Static SVG, no script. Values are the
 * "recall" columns of the public per-frame table (SOURCE), sorted by the first.
 */
export const DETECTION_SOURCE =
  "https://github.com/Janga786/rebot-crack-vision/blob/32eda02df0a34044dbf669a5047dca457a55bc93/evidence/perception/real-plate-2026-11-12/crack_detection_real.md";

const frames: [before: number, after: number][] = [
  [0, 86.78],
  [0, 84.76],
  [50.0, 81.49],
  [51.13, 79.35],
  [51.13, 88.66],
  [51.83, 77.9],
  [52.33, 85.71],
  [52.71, 79.03],
  [55.6, 80.73],
  [57.43, 76.07],
  [62.22, 84.32],
  [74.75, 81.3],
];
const TARGET = 90;
const mean = (k: 0 | 1) => Math.round(frames.reduce((sum, f) => sum + f[k], 0) / frames.length);

function Plot({ w, h, className }: { w: number; h: number; className?: string }) {
  const left = 44;
  const right = 8;
  const top = 10;
  const bottom = 24;
  const step = (w - left - right) / frames.length;
  const x = (i: number) => left + step * (i + 0.5);
  const y = (v: number) => h - bottom - 6 - (v / 100) * (h - top - bottom - 6);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`chart ${className ?? ""}`} aria-hidden="true">
      {[0, 50, 100].map((v) => (
        <g key={v}>
          <line x1={left} x2={w - right} y1={y(v)} y2={y(v)} className="gridline" />
          <text x={left - 8} y={y(v) + 4} textAnchor="end" className="tick">
            {v}%
          </text>
        </g>
      ))}
      <line x1={left} x2={w - right} y1={y(TARGET)} y2={y(TARGET)} className="limit" />
      <text x={left + 4} y={y(TARGET) - 5}>
        my target, {TARGET}%
      </text>
      {frames.map(([before, after], i) => (
        <g key={i} className="pt">
          <title>{Math.round(before) + "% before, " + Math.round(after) + "% after"}</title>
          <rect x={x(i) - step / 2} y={top} width={step} height={h - top - bottom} fill="transparent" />
          <line x1={x(i)} x2={x(i)} y1={y(before)} y2={y(after)} stroke="var(--muted)" strokeWidth="1" />
          <circle cx={x(i)} cy={y(before)} r="5.5" fill="var(--mark-2)" stroke="var(--surface)" strokeWidth="2" />
          <circle cx={x(i)} cy={y(after)} r="5.5" fill="var(--mark)" stroke="var(--surface)" strokeWidth="2" />
        </g>
      ))}
      <text x={x(1) + 12} y={y(0) - 8}>
        two frames where the crack was lost
      </text>
      <text x={(left + w - right) / 2} y={h - 4} textAnchor="middle" className="tick">
        12 camera frames
      </text>
    </svg>
  );
}

export function DetectionRecall({ wide, caption }: { wide: [number, number]; caption: React.ReactNode }) {
  return (
    <figure className="panel">
      <p className="fig-title">Share of the main crack line found in each camera frame</p>
      <p className="small key">
        <span className="dot dot-2" /> before two fixes, {mean(0)}% on average
        <span className="dot dot-1" /> after, {mean(1)}%
      </p>
      <div
        role="img"
        aria-label={`Dot plot of 12 camera frames. Before two fixes the pipeline found ${mean(0)}% of the main crack line on average and lost it entirely in two frames. After them it found ${mean(1)}% on average, between 76% and 89%. The target was ${TARGET}%.`}
      >
        <Plot w={wide[0]} h={wide[1]} className="wide-only" />
        <Plot w={354} h={220} className="narrow-only" />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
