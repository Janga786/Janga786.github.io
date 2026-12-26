/**
 * Success on the navigation benchmark, in simulation: my first full run, my
 * final run with its 95% interval, and the range of published results.
 * Static SVG, no script. The numbers are the ones on the humanoid page.
 */
const MAX = 60;
const FIRST = 0.76;
const FINAL = 18.3;
const INTERVAL = [16.1, 20.7];
const PUBLISHED = [24.4, 50.2];

function Plot({ w, short, className }: { w: number; short?: boolean; className?: string }) {
  const h = 150;
  const left = 16;
  const right = 16;
  const base = h - 30;
  const cy = base - 50;
  const x = (v: number) => left + (v / MAX) * (w - left - right);

  return (
    <svg viewBox={"0 0 " + w + " " + h} className={"chart " + (className ?? "")} aria-hidden="true">
      {[0, 10, 20, 30, 40, 50, 60].map((v) => (
        <g key={v}>
          <line x1={x(v)} x2={x(v)} y1={14} y2={base} className="gridline" />
          <text x={x(v)} y={base + 18} textAnchor="middle" className="tick">
            {v}%
          </text>
        </g>
      ))}
      <line x1={left} x2={w - right} y1={base} y2={base} className="axis" />
      <rect x={x(PUBLISHED[0])} y={cy - 15} width={x(PUBLISHED[1]) - x(PUBLISHED[0])} height={30} rx={6} className="band" />
      <text x={(x(PUBLISHED[0]) + x(PUBLISHED[1])) / 2} y={cy + 4.5} textAnchor="middle">
        {short ? "published" : "published results, 24.4% to 50.2%"}
      </text>
      {short ? (
        <text x={(x(PUBLISHED[0]) + x(PUBLISHED[1])) / 2} y={cy + 33} textAnchor="middle">
          24.4% to 50.2%
        </text>
      ) : null}
      <line x1={x(FIRST) + 10} x2={x(INTERVAL[0]) - 8} y1={cy} y2={cy} stroke="var(--muted)" strokeDasharray="2 4" />
      <circle cx={x(FIRST)} cy={cy} r="5.5" fill="var(--mark-2)" stroke="var(--surface)" strokeWidth="2" />
      <text x={x(FIRST) - 6} y={cy + 33}>
        {short ? "under 1%" : "first full run, under 1%"}
      </text>
      <line x1={x(INTERVAL[0])} x2={x(INTERVAL[1])} y1={cy} y2={cy} stroke="var(--mark)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={x(FINAL)} cy={cy} r="6.5" fill="var(--mark)" stroke="var(--surface)" strokeWidth="2" />
      <text x={x(INTERVAL[0]) - 2} y={cy - 22} fontWeight="650">
        {short ? "18.3% after fixes" : "18.3% after fixes and a retrained policy"}
      </text>
    </svg>
  );
}

export function BenchmarkRange({ wide, caption }: { wide: number; caption: React.ReactNode }) {
  return (
    <figure className="panel">
      <p className="fig-title">Success on the benchmark: from under 1% to 18.3%, still below published results</p>
      <div
        role="img"
        aria-label="Success rate on the navigation benchmark, in simulation. My first full run scored under 1%. My final run scored 18.3%, with a 95% interval of 16.1% to 20.7%. Published results run from 24.4% to 50.2%."
      >
        <Plot w={wide} className="wide-only" />
        <Plot w={354} short className="narrow-only" />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
