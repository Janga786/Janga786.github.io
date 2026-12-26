import timing from "@/content/loop-timing.json";

/**
 * Loop periods of the arm's control loop. Static SVG, no script. The data
 * comes from scripts/loop_timing.py, which reads the public run logs.
 */
const MAX_MS = 54;
const TICKS_X = [0, 5, 10, 20, 30, 40, 50];
const TICKS_Y = [1, 100, 10000];

const count = (n: number) => n.toLocaleString("en-US");

function Plot({ w, h, className }: { w: number; h: number; className?: string }) {
  const left = 50;
  const right = 8;
  const top = 26;
  const bottom = 24;
  const x = (ms: number) => left + (ms / MAX_MS) * (w - left - right);
  const y = (n: number) => h - bottom - ((Math.log10(n) + 0.35) / 5.85) * (h - top - bottom);
  // On a phone the limit label drops below the median label so they do not meet.
  const limitY = top + (w < 400 ? 52 : 10);
  const barWidth = Math.max(3, x(0.5) - x(0) - 0.6);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`chart ${className ?? ""}`} aria-hidden="true">
      <text x={0} y={12} className="tick">
        cycles, log scale
      </text>
      {TICKS_Y.map((n) => (
        <g key={n}>
          <line x1={left} x2={w - right} y1={y(n)} y2={y(n)} className="gridline" />
          <text x={left - 8} y={y(n) + 4} textAnchor="end" className="tick">
            {count(n)}
          </text>
        </g>
      ))}
      <line x1={left} x2={w - right} y1={h - bottom} y2={h - bottom} className="axis" />
      {TICKS_X.map((t) => (
        <text key={t} x={x(t)} y={h - bottom + 16} textAnchor="middle" className="tick">
          {t === 50 ? "50 ms" : t}
        </text>
      ))}
      {timing.bins.map(([ms, n]) => (
        <rect
          key={ms}
          x={x(ms) - barWidth / 2}
          y={y(n)}
          width={barWidth}
          height={h - bottom - y(n)}
          className="bar"
        />
      ))}
      <line x1={x(50)} x2={x(50)} y1={top} y2={h - bottom} className="limit" />
      <text x={x(50) - 6} y={limitY} textAnchor="end">
        over 50 ms, the arm parks
      </text>
      <text x={x(7)} y={y(60000)}>
        {`median ${timing.median.toFixed(1)}, p99 ${timing.p99.toFixed(1)} ms`}
      </text>
      <text x={x(17.5)} y={y(60)}>
        {`${count(timing.over10ms)} slow cycles,`}
        <tspan x={x(17.5)} dy="17">
          {`worst ${timing.max.toFixed(1)} ms`}
        </tspan>
      </text>
    </svg>
  );
}

const share = ((100 * timing.atMost6ms) / timing.cycles).toFixed(1);

export function LoopHistogram({ wide, caption }: { wide: [number, number]; caption: React.ReactNode }) {
  return (
    <figure className="panel">
      <p className="fig-title">Time between motor commands in October&apos;s test runs: {share}% at 6 ms or less</p>
      <div
        role="img"
        aria-label={`Histogram of ${count(timing.cycles)} control-loop periods. The median is ${timing.median} ms and the 99th percentile ${timing.p99} ms. ${timing.over10ms} cycles took between 12 and ${timing.max} ms. The limit is 50 ms.`}
      >
        <Plot w={wide[0]} h={wide[1]} className="wide-only" />
        <Plot w={354} h={220} className="narrow-only" />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
