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
    color: "var(--series-1)",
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
    color: "var(--series-2)",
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
    <figure>
      <div className="card p-5 sm:p-6">
        <p className="font-medium text-fg">Tracking error on the crack trace, one dot per trace</p>
        <p className="mt-1 text-sm text-muted">
          Real arm, 21 Nov 2026. Millimeters rms, computed from the joint encoders. Lower is better.
        </p>

        <div className="mt-5 space-y-4">
          {rows.map((row) => (
            <div key={row.name}>
              <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
                <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" className="self-center">
                  <circle cx="5" cy="5" r="5" fill={row.color} />
                </svg>
                <span className="font-medium text-fg">{row.name}</span>
                <span className="text-muted">{row.note}</span>
              </p>
              <svg
                viewBox={`0 0 ${W} ${H}`}
                role="img"
                aria-label={`${row.name}: ${row.traces.length} traces between ${Math.min(
                  ...row.traces.map((t) => t.mm),
                ).toFixed(2)} and ${Math.max(...row.traces.map((t) => t.mm)).toFixed(2)} mm rms.`}
                className="mt-1 block h-auto w-full"
              >
                {ticks.map((t) => (
                  <line key={t} x1={x(t)} x2={x(t)} y1="0" y2={H} stroke="var(--line)" strokeWidth="1" />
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
                  <circle key={t.run} cx={cx} cy={cy} r={R} fill={row.color} stroke="var(--card)" strokeWidth="2">
                    <title>{`Run ${t.run}: ${t.mm.toFixed(2)} mm rms`}</title>
                  </circle>
                ))}
              </svg>
            </div>
          ))}
        </div>

        <div aria-hidden="true" className="num relative mt-1 h-5 text-xs text-faint">
          {ticks.map((t) => (
            <span
              key={t}
              className="absolute -translate-x-1/2"
              style={{ left: `${(x(t) / W) * 100}%` }}
            >
              {t}
            </span>
          ))}
        </div>
        <p className="mt-1 text-center text-xs text-faint">
          gripper position error from the joint encoders, mm rms (dashed line: mean of the row)
        </p>

        <details className="mt-4 text-sm">
          <summary className="inline-block cursor-pointer py-1 text-muted hover:text-fg">Values as a table</summary>
          <div className="mt-3 overflow-x-auto">
            <table className="num w-full min-w-[20rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-muted">
                  <th scope="col" className="py-1.5 pr-4 font-normal">
                    Feed-forward
                  </th>
                  <th scope="col" className="py-1.5 pr-4 font-normal">
                    Run
                  </th>
                  <th scope="col" className="py-1.5 font-normal">
                    mm rms
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.flatMap((row) =>
                  row.traces.map((t) => (
                    <tr key={t.run} className="border-b border-line last:border-b-0">
                      <td className="py-1.5 pr-4 text-muted">{row.name}</td>
                      <td className="py-1.5 pr-4">{t.run}</td>
                      <td className="py-1.5">{t.mm.toFixed(2)}</td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </details>
      </div>
      <figcaption className="mt-2.5 text-sm leading-relaxed text-muted">
        Each dot is one trace of the same crack, detected and planned again on every run. The nine
        friction-model traces (runs 12 to 32) and the three earlier-feed-forward traces (runs 36, 37 and 46)
        ran in separate blocks of the 21 Nov session, in random order within each block. Five more
        friction-model reference traces spread through the session read 1.80 to 2.59 mm. This is joint
        tracking, not distance from the crack: in the same session the wrist camera measured the tool about
        6 mm to the side of the crack&apos;s centerline with the friction model, and 3.7 mm with the earlier
        feed-forward.{" "}
        <a href={SOURCE} className="link">
          Per-run table
        </a>
      </figcaption>
    </figure>
  );
}
