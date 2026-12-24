/**
 * Per-trace tracking error from the 21 Nov 2026 arm session: nine repeated
 * traces with the fitted friction model and three with the earlier
 * feed-forward. Static SVG, no script. Values are from the public per-run
 * table linked under the plot.
 */

const SOURCE =
  "https://github.com/Janga786/rebot-crack-vision/blob/main/evidence/operator/lab-session-2026-11-20/analysis/block_tables.md";

type Trace = { run: number; mm: number };

const rows: { name: string; note: string; color: string; traces: Trace[] }[] = [
  {
    name: "Fitted friction model",
    note: "9 traces, mean 2.0 mm rms",
    color: "var(--mark)",
    traces: [
      { run: 12, mm: 2.19 },
      { run: 14, mm: 1.87 },
      { run: 21, mm: 2.14 },
      { run: 22, mm: 2.16 },
      { run: 25, mm: 2.0 },
      { run: 27, mm: 1.47 },
      { run: 28, mm: 2.61 },
      { run: 30, mm: 1.93 },
      { run: 32, mm: 1.97 },
    ],
  },
  {
    name: "Earlier feed-forward",
    note: "3 traces, mean 4.8 mm rms",
    color: "var(--mark-2)",
    traces: [
      { run: 36, mm: 4.52 },
      { run: 37, mm: 4.93 },
      { run: 46, mm: 5.0 },
    ],
  },
];

const MAX_MM = 6;
const W = 420;
const H = 104;
const PAD = 12;
const R = 6;
const GAP = 2 * R + 2;

function x(mm: number) {
  return PAD + (mm / MAX_MM) * (W - 2 * PAD);
}

/** Spread overlapping dots up and down so each one stays visible. */
function swarm(traces: Trace[]) {
  const placed: { cx: number; cy: number; t: Trace }[] = [];
  for (const t of [...traces].sort((a, b) => a.mm - b.mm)) {
    const cx = x(t.mm);
    const steps = [0];
    for (let k = 1; k <= 11; k++) steps.push(-k * 3.5, k * 3.5);
    const dy =
      steps.find((d) => placed.every((p) => Math.hypot(p.cx - cx, p.cy - (H / 2 + d)) >= GAP)) ?? 0;
    placed.push({ cx, cy: H / 2 + dy, t });
  }
  return placed;
}

function mean(traces: Trace[]) {
  return traces.reduce((sum, t) => sum + t.mm, 0) / traces.length;
}

export function TraceErrorPlot() {
  const ticks = Array.from({ length: MAX_MM + 1 }, (_, i) => i);

  return (
    <figure style={{ maxWidth: 560 }}>
      <p className="fig-title">Distance between planned and measured gripper position, one dot per trace</p>
      {rows.map((row) => (
        <div key={row.name}>
          <p className="small" style={{ marginTop: 12 }}>
            {row.name}: {row.note}
          </p>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            className="chart"
            aria-label={`${row.name}: ${row.traces.length} traces between ${Math.min(
              ...row.traces.map((t) => t.mm),
            ).toFixed(2)} and ${Math.max(...row.traces.map((t) => t.mm)).toFixed(2)} mm rms.`}
          >
            {ticks.map((t) => (
              <line key={t} x1={x(t)} x2={x(t)} y1="0" y2={H} className="gridline" />
            ))}
            <line
              x1={x(mean(row.traces))}
              x2={x(mean(row.traces))}
              y1="6"
              y2={H - 6}
              stroke="var(--muted)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            {swarm(row.traces).map(({ cx, cy, t }) => (
              <circle key={t.run} cx={cx} cy={cy} r={R} fill={row.color} stroke="var(--bg)" strokeWidth="2">
                <title>{`Run ${t.run}: ${t.mm.toFixed(2)} mm rms`}</title>
              </circle>
            ))}
          </svg>
        </div>
      ))}
      <svg viewBox={`0 0 ${W} 18`} className="chart" aria-hidden="true">
        {ticks.map((t) => (
          <text key={t} x={x(t)} y="13" textAnchor="middle" className="tick">
            {t === MAX_MM ? `${t} mm` : t}
          </text>
        ))}
      </svg>
      <figcaption>
        On the arm, 21 Nov 2026, rms per trace, computed from the joint encoders. Dashed line: mean of the row. The nine
        friction-model traces (runs 12 to 32) and the three earlier ones (runs 36, 37 and 46) ran in separate blocks of
        one session. Five more friction-model traces spread through the session read 1.80 to 2.59 mm.{" "}
        <a href={SOURCE}>Per-run table</a>.
      </figcaption>
    </figure>
  );
}
